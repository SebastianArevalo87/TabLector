package com.tablector;

import android.content.ContentResolver;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.provider.OpenableColumns;
import android.util.Base64;
import android.view.WindowManager;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;

/**
 * Lo que la página no puede hacer sola dentro de Android:
 * - recibir un archivo abierto desde otra app ("Abrir con" o "Compartir"),
 * - entregar un archivo exportado al menú Compartir del teléfono,
 * - mantener la pantalla encendida mientras suena una canción.
 */
@CapacitorPlugin(name = "TabLector")
public class TabLectorPlugin extends Plugin {

    private static final long MAX_BYTES = 40L * 1024 * 1024;

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        if (intent == null) return;
        String action = intent.getAction();
        Uri uri = null;
        if (Intent.ACTION_VIEW.equals(action)) {
            uri = intent.getData();
        } else if (Intent.ACTION_SEND.equals(action)) {
            uri = intent.getParcelableExtra(Intent.EXTRA_STREAM);
        }
        if (uri == null) return;
        // Para que al girar la pantalla o volver a la app no se abra otra vez.
        intent.setAction(Intent.ACTION_MAIN);
        final Uri file = uri;
        new Thread(() -> readAndSend(file)).start();
    }

    private void readAndSend(Uri uri) {
        JSObject data = new JSObject();
        data.put("name", displayName(uri));
        try (InputStream in = getContext().getContentResolver().openInputStream(uri)) {
            if (in == null) throw new Exception("no se pudo abrir");
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[65536];
            long total = 0;
            int n;
            while ((n = in.read(buf)) > 0) {
                total += n;
                if (total > MAX_BYTES) throw new Exception("too large");
                out.write(buf, 0, n);
            }
            data.put("data", Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP));
        } catch (Exception e) {
            data.put("error", e.getMessage());
        }
        // Si la página aún no está lista, el aviso espera hasta que se suscriba.
        notifyListeners("fileOpened", data, true);
    }

    private String displayName(Uri uri) {
        String name = null;
        if (ContentResolver.SCHEME_CONTENT.equals(uri.getScheme())) {
            try (Cursor c = getContext().getContentResolver().query(uri, new String[] { OpenableColumns.DISPLAY_NAME }, null, null, null)) {
                if (c != null && c.moveToFirst()) name = c.getString(0);
            } catch (Exception ignored) {}
        }
        if (name == null) name = uri.getLastPathSegment();
        return name == null ? "archivo" : name;
    }

    /** Guarda el archivo exportado en la caché y abre el menú Compartir. */
    @PluginMethod
    public void share(PluginCall call) {
        String name = call.getString("name", "archivo");
        String b64 = call.getString("data");
        String mime = call.getString("mime", "application/octet-stream");
        String title = call.getString("title", "");
        if (b64 == null) {
            call.reject("sin datos");
            return;
        }
        try {
            File dir = new File(getContext().getCacheDir(), "exportar");
            if (dir.exists()) {
                File[] old = dir.listFiles();
                if (old != null) for (File f : old) f.delete();
            } else {
                dir.mkdirs();
            }
            File file = new File(dir, name.replaceAll("[\\\\/:*?\"<>|]+", "_"));
            try (FileOutputStream fo = new FileOutputStream(file)) {
                fo.write(Base64.decode(b64, Base64.DEFAULT));
            }
            Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", file);
            Intent send = new Intent(Intent.ACTION_SEND);
            send.setType(mime);
            send.putExtra(Intent.EXTRA_STREAM, uri);
            send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            Intent chooser = Intent.createChooser(send, title);
            chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            getActivity().startActivity(chooser);
            call.resolve();
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }

    /** Pantalla siempre encendida mientras suena una canción. */
    @PluginMethod
    public void keepAwake(PluginCall call) {
        boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        getActivity().runOnUiThread(() -> {
            if (on) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        });
        call.resolve();
    }
}
