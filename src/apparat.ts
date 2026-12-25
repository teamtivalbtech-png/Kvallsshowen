/** Webbläsare på tv-apparater, boxar och spelkonsoler. De ska få tv-vyn direkt på startadressen. */
export const TVUA=/KvallsshowenTV|SmartTV|SMART-TV|Tizen(?!.*Mobile)|Web0S|WebOS|BRAVIA|Google ?TV|Android ?TV|AFT[A-Z]|HbbTV|VIDAA|NetCast|Viera|CrKey|TV Safari|NetTV|Roku|AppleTV|PlayStation|Xbox/i;
export const arTv=()=>!!(window as any).KvTV||TVUA.test(navigator.userAgent);
