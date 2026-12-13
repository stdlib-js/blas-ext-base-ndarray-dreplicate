"use strict";var q=function(i,r){return function(){try{return r||i((r={exports:{}}).exports,r),r.exports}catch(e){throw (r=0, e)}};};var s=q(function(m,n){
var d=require('@stdlib/ndarray-base-numel-dimension/dist'),a=require('@stdlib/ndarray-base-stride/dist'),u=require('@stdlib/ndarray-base-offset/dist'),v=require('@stdlib/ndarray-base-data-buffer/dist'),c=require('@stdlib/ndarray-base-ndarraylike2scalar/dist'),o=require('@stdlib/blas-ext-base-dreplicate/dist').ndarray;function l(i){var r,e,t;return e=i[0],r=i[1],t=c(i[2]),o(d(e,0),t,v(e),a(e,0),u(e),v(r),a(r,0),u(r)),r}n.exports=l
});var f=s();module.exports=f;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
