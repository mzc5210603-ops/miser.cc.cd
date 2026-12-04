/* FONTERY */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var FONTS=[
  ['Georgia','衬线经典','Georgia, serif'],
  ['Times New Roman','古典衬线','"Times New Roman", serif'],
  ['Helvetica','现代无衬线','Helvetica, Arial, sans-serif'],
  ['Arial','通用无衬线','Arial, sans-serif'],
  ['Verdana','易读无衬线','Verdana, sans-serif'],
  ['Trebuchet MS','人文无衬线','"Trebuchet MS", sans-serif'],
  ['Courier New','打字机等宽','"Courier New", monospace'],
  ['Consolas','编程等宽','Consolas, monospace'],
  ['Impact','标题粗黑','Impact, sans-serif'],
  ['Brush Script MT','手写花体','"Brush Script MT", cursive'],
  ['Palatino','优雅衬线','"Palatino Linotype", serif'],
  ['Garamond','复古衬线','Garamond, serif'],
  ['宋体','中文衬线','SimSun, serif'],
  ['黑体','中文无衬线','SimHei, sans-serif'],
  ['楷体','中文手写','KaiTi, serif'],
  ['微软雅黑','中文现代','"Microsoft YaHei", sans-serif']
];
function render(){
  var t=$('#sample').value||'Typography matters',size=$('#size').value;
  $('#sizeV').textContent=size;
  $('#list').innerHTML=FONTS.map(function(f){
    return '<div class="item"><div class="fname"><b>'+f[0]+'</b><span>'+f[1]+'</span></div><div class="sample" style="font-family:'+f[2]+';font-size:'+size+'px">'+escapeHtml(t)+'</div></div>';
  }).join('');
}
function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
$('#sample').addEventListener('input',render);
$('#size').addEventListener('input',render);
render();
})();
