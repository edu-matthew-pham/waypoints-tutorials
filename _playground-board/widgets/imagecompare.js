// Shared HAX image comparison. The sandbox sends only its numeric slider position.
(function(B){
  'use strict';
  var frame=null,activeSpec=null,cached=null,position=50,before=0,after=0;
  function get(path,format){
    var url=new URL(path,location.href);if(B.q.get('v'))url.searchParams.set('v',B.q.get('v'));
    return fetch(url,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r[format]();});
  }
  function asset(){
    if(!cached)cached=get('shared/compare-image.html','text').then(function(html){if(!html.includes('__WP_COMPARE_CONFIG__'))throw new Error('Missing comparison configuration');return html;}).catch(function(err){cached=null;throw err;});
    return cached;
  }
  function current(f,spec){return f===frame&&spec===B.spec&&spec===activeSpec&&f.isConnected;}
  function post(){B.post({scope:{vars:{compare_position:position,seen_before:before,seen_after:after},points:{}}},'');}
  function stop(){if(frame)frame.remove();frame=null;activeSpec=null;B.el('board').setAttribute('role','img');}
  window.addEventListener('message',function(event){
    if(!frame||!current(frame,activeSpec)||event.source!==frame.contentWindow||event.origin!=='null')return;
    var data=event.data;
    if(!data||data.name!=='position'||!Number.isInteger(data.value)||data.value<0||data.value>100)return;
    if(data.value!==position)B.moved=true;
    position=data.value;if(position<=5)before=1;if(position>=95)after=1;post();
  });
  function image(buffer){
    var bytes=new Uint8Array(buffer),binary='';
    if(bytes.length>250000)throw new Error('Diagram is too large');
    for(var i=0;i<bytes.length;i++)binary+=String.fromCharCode(bytes[i]);
    return 'data:image/svg+xml;base64,'+btoa(binary);
  }
  B.widget('imagecompare',{
    sections:['board'],label:function(){return 'Compare a place before and after';},stop:stop,
    parse:function(spec){if(!/^[a-z0-9][a-z0-9-]{0,63}$/.test(spec.activity||''))throw new Error('Use a local image comparison activity name.');},
    start:function(){
      var spec=B.spec,board=B.el('board');stop();
      if(B.jsxBoard){JXG.JSXGraph.freeBoard(B.jsxBoard);B.jsxBoard=null;}
      var f=document.createElement('iframe');f.title='Image comparison activity';f.setAttribute('sandbox','allow-scripts');f.setAttribute('referrerpolicy','no-referrer');f.style.cssText='width:100%;height:100%;display:block;border:0;border-radius:10px;background:#fff';
      frame=f;activeSpec=spec;before=0;after=0;position=50;B.moved=false;board.setAttribute('role','group');board.replaceChildren(f);B.say('Loading image comparison…');post();
      var base='shared/image-comparison/'+spec.activity;
      Promise.all([asset(),get(base+'-comparison.json','json'),get(base+'-before.svg','arrayBuffer'),get(base+'-after.svg','arrayBuffer')]).then(function(parts){
        if(!current(f,spec))return;
        var config=parts[1];config.before.src=image(parts[2]);config.after.src=image(parts[3]);config.position=50;
        f.srcdoc=parts[0].replace('__WP_COMPARE_CONFIG__',function(){return JSON.stringify(config).replace(/</g,'\\u003c');});B.say('');
      }).catch(function(){if(current(f,spec))B.fail('The image comparison could not load. Try reloading the page.');});
    }
  });
})(WPB);
