/* Solist Game - interstitial ad settings (edit this file only)
   image   : picture shown on the ad page (put the file next to index.html)
   link    : opened when the player taps the picture
   seconds : countdown before the close (X) button appears
   everyN  : show the ad every N-th time (1 = every time)
   enabled : false turns the ad page off
   After changing this file or the image, raise the cache number in sw.js. */
window.AD_CONFIG={
  enabled:true,
  seconds:10,
  everyN:3,
  image:'ad.jpg',
  link:'https://cafebazaar.ir/app/ir.solist.game'
};
