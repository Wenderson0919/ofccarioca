package com.nexion.launcher.update;
import android.content.Context;
import android.content.pm.PackageInfo;
import android.os.Build;
import com.nexion.online.R;
import com.google.gson.Gson;
import java.net.URL;
import javax.net.ssl.HttpsURLConnection;
import java.io.*;
import java.nio.charset.StandardCharsets;

public class LauncherUpdateChecker {
    public interface UpdateCheckListener {void onUpdateAvailable(UpdateInfo info);void onNoUpdateAvailable();void onError(String error);}
    public static void checkForUpdate(Context context,UpdateCheckListener listener){
        new Thread(() -> {
            HttpsURLConnection c=null;
            try {
                String endpoint=context.getString(R.string.carioca_update_url).trim();
                if(endpoint.isEmpty()){listener.onNoUpdateAvailable();return;}
                URL url=new URL(endpoint);if(!"https".equalsIgnoreCase(url.getProtocol()))throw new IOException("HTTPS obrigatório");
                c=(HttpsURLConnection)url.openConnection();c.setConnectTimeout(10000);c.setReadTimeout(10000);c.setInstanceFollowRedirects(false);
                if(c.getResponseCode()!=200)throw new IOException("Manifesto indisponível");
                ByteArrayOutputStream buffer=new ByteArrayOutputStream();
                try(InputStream in=c.getInputStream()){byte[] b=new byte[4096];int n;while((n=in.read(b))!=-1){if(buffer.size()+n>65536)throw new IOException("Manifesto inválido");buffer.write(b,0,n);}}
                UpdateInfo info=new Gson().fromJson(new String(buffer.toByteArray(),StandardCharsets.UTF_8),UpdateInfo.class);
                if(info==null)throw new IOException("Manifesto inválido");
                PackageInfo current=context.getPackageManager().getPackageInfo(context.getPackageName(),0);
                long version=Build.VERSION.SDK_INT>=28?current.getLongVersionCode():current.versionCode;
                if(!info.isUpdate()||info.getVersionCode()<=version){listener.onNoUpdateAvailable();return;}
                if(info.getVersion()==null||info.getSha256()==null||!info.getSha256().matches("(?i)[0-9a-f]{64}")||info.getUpdateUrl()==null||!"https".equalsIgnoreCase(new URL(info.getUpdateUrl()).getProtocol()))throw new IOException("Atualização inválida");
                listener.onUpdateAvailable(info);
            }catch(Exception e){listener.onError("Não foi possível verificar atualização");}finally{if(c!=null)c.disconnect();}
        },"CariocaUpdateCheck").start();
    }
}