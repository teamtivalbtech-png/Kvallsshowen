package se.kvallsshowen.tv;
import android.app.Activity;import android.app.PendingIntent;import android.content.*;import android.content.pm.PackageInstaller;import android.net.Uri;import android.os.Bundle;import android.view.KeyEvent;import android.view.View;import android.view.WindowManager;import android.webkit.*;
import java.io.*;import java.net.HttpURLConnection;
/** Öppnar Kvällsshowen i helskärm. Allt innehåll kommer från webbplatsen, så appen behöver sällan uppdateras. */
public class MainActivity extends Activity{
  static final String URL="https://kvallsshowen.vercel.app/tv",APK="https://kvallsshowen.vercel.app/app.apk",KLAR="se.kvallsshowen.tv.INSTALL";WebView w;String egen;volatile boolean laddar;
  SharedPreferences minne(){return getSharedPreferences("kvallsshowen",0);}
  /** Tv:ns eget namn är standard. YouTube stoppar filmer efter en minut om appen utger sig för att vara en dator. */
  void namn(){boolean dator=minne().getBoolean("dator",false);w.getSettings().setUserAgentString(dator?egen.replaceAll("\\(Linux; Android[^)]*\\)","(X11; Linux x86_64)").replace("Version/4.0 ","").replace(" Mobile","")+" KvallsshowenTV":egen);}
  /** Det sidan kan be appen om. Även YouTubes ruta når det här, så inget här tar emot adresser utifrån. */
  class Bro{
    @JavascriptInterface public String version(){return "1.5";}
    @JavascriptInterface public String lage(){return minne().getBoolean("dator",false)?"dator":"tv";}
    @JavascriptInterface public void byt(final String m){minne().edit().putBoolean("dator","dator".equals(m)).apply();runOnUiThread(()->{if(w!=null){namn();w.loadUrl(URL);}});}
    /** Spelar en låt i tv:ns YouTube-app. Tillbaka-knappen leder hit igen. */
    @JavascriptInterface public boolean youtube(String id,int sek){if(id==null||!id.matches("[A-Za-z0-9_-]{11}"))return false;Uri u=Uri.parse("https://www.youtube.com/watch?v="+id+(sek>0?"&t="+sek+"s":""));for(String p:new String[]{"com.google.android.youtube.tv","com.google.android.youtube",null}){try{Intent i=new Intent(Intent.ACTION_VIEW,u);if(p!=null)i.setPackage(p);startActivity(i);return true;}catch(Exception e){}}return false;}
    /** Hämtar den senaste appen från Kvällsshowens egen adress. Tv:n frågar själv innan den installeras. */
    @JavascriptInterface public void uppdatera(){if(laddar)return;laddar=true;new Thread(()->{String f=null;try{hamta();}catch(Exception e){f=String.valueOf(e.getMessage());}laddar=false;svar(f==null?"laddad":"fel");}).start();}
  }
  void svar(final String s){runOnUiThread(()->{try{w.evaluateJavascript("window.__app&&window.__app('"+s+"')",null);}catch(Exception e){}});}
  void hamta()throws Exception{
    HttpURLConnection c=(HttpURLConnection)new java.net.URL(APK+"?t="+System.currentTimeMillis()).openConnection();c.setConnectTimeout(15000);c.setReadTimeout(20000);if(c.getResponseCode()!=200)throw new IOException("svar");
    PackageInstaller pi=getPackageManager().getPackageInstaller();PackageInstaller.SessionParams sp=new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);sp.setAppPackageName(getPackageName());int id=pi.createSession(sp);
    try(PackageInstaller.Session s=pi.openSession(id)){try(InputStream in=c.getInputStream();OutputStream ut=s.openWrite("app",0,-1)){byte[] b=new byte[16384];int n;while((n=in.read(b))>0)ut.write(b,0,n);s.fsync(ut);}
      Intent i=new Intent(KLAR).setClass(this,MainActivity.class);s.commit(PendingIntent.getActivity(this,id,i,PendingIntent.FLAG_UPDATE_CURRENT|(android.os.Build.VERSION.SDK_INT>=31?PendingIntent.FLAG_MUTABLE:0)).getIntentSender());}}
  @Override protected void onNewIntent(Intent i){super.onNewIntent(i);if(i==null||!KLAR.equals(i.getAction()))return;int s=i.getIntExtra(PackageInstaller.EXTRA_STATUS,-9);if(s==PackageInstaller.STATUS_PENDING_USER_ACTION){Intent f=i.getParcelableExtra(Intent.EXTRA_INTENT);if(f!=null)try{startActivity(f);}catch(Exception e){svar("fel");}}else if(s!=PackageInstaller.STATUS_SUCCESS)svar("avbruten");}
  @Override protected void onCreate(Bundle b){super.onCreate(b);getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);w=new WebView(this);setContentView(w);hide();
    WebSettings s=w.getSettings();egen=s.getUserAgentString();namn();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setMediaPlaybackRequiresUserGesture(false);s.setTextZoom(100);s.setUseWideViewPort(true);s.setLoadWithOverviewMode(true);s.setSupportZoom(false);s.setBuiltInZoomControls(false);s.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);CookieManager.getInstance().setAcceptCookie(true);CookieManager.getInstance().setAcceptThirdPartyCookies(w,true);w.setFocusable(true);w.setFocusableInTouchMode(true);w.requestFocus();w.setOverScrollMode(View.OVER_SCROLL_NEVER);w.setVerticalScrollBarEnabled(false);w.setHorizontalScrollBarEnabled(false);
    w.addJavascriptInterface(new Bro(),"KvTV");
    w.setBackgroundColor(0xFF16081F);w.setLayerType(View.LAYER_TYPE_HARDWARE,null);w.setWebChromeClient(new WebChromeClient(){@Override public android.graphics.Bitmap getDefaultVideoPoster(){return android.graphics.Bitmap.createBitmap(1,1,android.graphics.Bitmap.Config.ARGB_8888);}});
    w.setWebViewClient(new WebViewClient(){@Override public void onReceivedError(WebView v,WebResourceRequest r,WebResourceError e){if(r.isForMainFrame())v.postDelayed(()->v.loadUrl(URL),4000);}});
    if(b==null)w.loadUrl(URL);else w.restoreState(b);}
  void hide(){getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);}
  @Override public void onWindowFocusChanged(boolean f){super.onWindowFocusChanged(f);if(f)hide();}
  @Override protected void onSaveInstanceState(Bundle o){super.onSaveInstanceState(o);w.saveState(o);}
  /** Hemknappen eller en annan app: sidan tystnar direkt och fortsätter när man kommer tillbaka. */
  void bg(boolean on){try{w.evaluateJavascript("window.__bg&&window.__bg("+(on?1:0)+")",null);}catch(Exception e){}}
  @Override protected void onPause(){bg(true);super.onPause();w.onPause();}
  @Override protected void onStop(){bg(true);super.onStop();}
  @Override protected void onResume(){super.onResume();w.onResume();bg(false);}
  @Override protected void onDestroy(){if(w!=null){bg(true);w.loadUrl("about:blank");w.destroy();w=null;}super.onDestroy();}
  @Override public boolean onKeyDown(int k,KeyEvent e){if(k==KeyEvent.KEYCODE_BACK&&w.canGoBack()){w.goBack();return true;}return super.onKeyDown(k,e);}
}
