package com.nexion.launcher.activity;

import android.app.Dialog;
import android.content.Intent;
import android.widget.*;
import com.nexion.online.R;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.auth.*;
import com.google.android.gms.auth.api.signin.*;
import com.google.android.gms.common.api.ApiException;

/** Uses provider SDKs, never collects provider passwords. No game authentication bypass. */
final class CariocaAccount {
    private static final int GOOGLE_REQUEST=7301;
    private final MainActivity activity;
    private FirebaseAuth auth;
    private Dialog dialog;
    private boolean busy;
    CariocaAccount(MainActivity a){activity=a;}
    private String str(int id){return activity.getString(id).trim();}
    private void message(String s){Toast.makeText(activity,s,Toast.LENGTH_LONG).show();}
    private boolean configured(){return !str(R.string.carioca_firebase_app_id).isEmpty() && !str(R.string.carioca_firebase_api_key).isEmpty() && !str(R.string.carioca_firebase_project_id).isEmpty();}
    private boolean init(){
        if(!configured()){message("Vinculação ainda não configurada pelo administrador.");return false;}
        if(auth!=null)return true;
        try {
            FirebaseApp app;
            try{app=FirebaseApp.getInstance("carioca");}catch(IllegalStateException e){
                FirebaseOptions options=new FirebaseOptions.Builder().setApplicationId(str(R.string.carioca_firebase_app_id)).setApiKey(str(R.string.carioca_firebase_api_key)).setProjectId(str(R.string.carioca_firebase_project_id)).build();
                app=FirebaseApp.initializeApp(activity.getApplicationContext(),options,"carioca");
            }
            auth=FirebaseAuth.getInstance(app);return true;
        }catch(Exception e){message("Configuração de conta inválida.");return false;}
    }

    boolean hasGoogleAccount() {
        if (!init()) return false;
        FirebaseUser user = auth.getCurrentUser();
        if (user == null) return false;
        for (UserInfo provider : user.getProviderData()) {
            if ("google.com".equals(provider.getProviderId()))
                return true;
        }
        return false;
    }

    void show(){
        dialog=new Dialog(activity,android.R.style.Theme_Material_NoActionBar_Fullscreen);
        dialog.setContentView(R.layout.carioca_account);
        TextView status=dialog.findViewById(R.id.carioca_account_status);
        if(configured() && init() && auth.getCurrentUser()!=null)status.setText("Conta vinculada");
        dialog.findViewById(R.id.carioca_google).setOnClickListener(v -> google());
        dialog.findViewById(R.id.carioca_account_cancel).setOnClickListener(v -> dialog.dismiss());
        dialog.findViewById(R.id.carioca_logout).setOnClickListener(v -> {
            if(busy)return;
            if(auth!=null)auth.signOut();
            try{googleClient().signOut();}catch(Exception ignored){}
            status.setText("Nenhuma conta vinculada");
        });
        dialog.show(); if(dialog.getWindow()!=null){dialog.getWindow().setLayout(-1,-1);dialog.getWindow().getDecorView().setSystemUiVisibility(5894);}
    }
    private GoogleSignInClient googleClient(){return GoogleSignIn.getClient(activity,new GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN).requestIdToken(str(R.string.carioca_google_web_client)).build());}
    private void google(){
        if(busy||!init())return;
        if(str(R.string.carioca_google_web_client).isEmpty()){message("Google ainda não configurado.");return;}
        try{busy=true;GoogleSignInClient client=googleClient();client.signOut().addOnCompleteListener(task -> {
            try{activity.startActivityForResult(client.getSignInIntent(),GOOGLE_REQUEST);}catch(Exception e){busy=false;message("Google indisponível.");}
        });}catch(Exception e){busy=false;message("Google indisponível.");}
    }
    private void finishAuth(AuthCredential credential){
        auth.signInWithCredential(credential).addOnCompleteListener(activity,task -> {
            busy=false;
            if(task.isSuccessful() && auth.getCurrentUser()!=null){if(dialog!=null)dialog.dismiss();message("Conta vinculada com sucesso.");}
            else message("Não foi possível vincular a conta. Verifique o provedor.");
        });
    }
    boolean result(int request,int result,Intent data){
        if(request==GOOGLE_REQUEST){
            if(result!=android.app.Activity.RESULT_OK || data==null){busy=false;return true;}
            try{if(!init()){busy=false;return true;}String token=GoogleSignIn.getSignedInAccountFromIntent(data).getResult(ApiException.class).getIdToken();if(token==null){busy=false;message("Google não retornou a credencial.");}else finishAuth(GoogleAuthProvider.getCredential(token,null));}
            catch(Exception e){busy=false;message("Não foi possível entrar com Google.");}return true;
        }
        return false;
    }
}
