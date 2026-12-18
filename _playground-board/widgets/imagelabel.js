// Optional shared HAX image labelling: local activity JSON + original SVG; no learner text leaves its sandbox.
// widget: imagelabel; activity: lever-labelling. Checks see label_correct and n_attempts.
(function(B){
  'use strict';
  var frame=null, activeSpec=null, attempts=0, cached=null;
  function get(path,format){
    var url=new URL(path,location.href);if(B.q.get('v'))url.searchParams.set('v',B.q.get('v'));
    return fetch(url,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r[format]();});
  }
  function asset(){
    if(!cached)cached=get('shared/image-dropzone.html','text').then(function(html){if(!html.includes('__WP_IMAGE_DROPZONE_CONFIG__'))throw new Error('Missing image labelling configuration');return html;}).catch(function(err){cached=null;throw err;});
    return cached;
  }
  function current(f,spec){return f===frame&&spec===B.spec&&spec===activeSpec&&f.isConnected;}
  function post(correct){B.post({scope:{vars:{label_correct:correct?1:0,n_attempts:attempts},points:{}}},correct?'Correct':'');}
  function stop(){if(frame)frame.remove();frame=null;activeSpec=null;B.el('board').setAttribute('role','img');}
  window.addEventListener('message',function(event){
    if(!frame||!current(frame,activeSpec)||event.source!==frame.contentWindow||event.origin!=='null')return;
    var data=event.data;if(!data||typeof data!=='object')return;
    if(data.name==='attempts'&&Number.isSafeInteger(data.value)&&data.value>=0)attempts=data.value;
    if(data.name==='correct'&&typeof data.value==='boolean'){B.moved=true;post(data.value);}
  });
  B.widget('imagelabel',{
    sections:['board'],label:function(){return 'Label an engineering diagram';},stop:stop,
    parse:function(spec){if(!/^[a-z0-9][a-z0-9-]{0,63}$/.test(spec.activity||''))throw new Error('Use a local image labelling activity name.');},
    start:function(){
      var spec=B.spec,board=B.el('board');stop();
      if(B.jsxBoard){JXG.JSXGraph.freeBoard(B.jsxBoard);B.jsxBoard=null;}
      var f=document.createElement('iframe');f.title='Image labelling activity';f.setAttribute('sandbox','allow-scripts');f.setAttribute('referrerpolicy','no-referrer');f.style.cssText='width:100%;height:100%;display:block;border:0;border-radius:10px;background:#fff';
      frame=f;activeSpec=spec;attempts=0;B.moved=false;board.setAttribute('role','group');board.replaceChildren(f);B.say('Loading image labelling activity…');post(false);
      var base='shared/image-labelling/'+spec.activity;
      Promise.all([asset(),get(base+'.json','json'),get(base+'.svg','arrayBuffer')]).then(function(parts){
        if(!current(f,spec))return;
        var config=parts[1],bytes=new Uint8Array(parts[2]),binary='';
        if(bytes.length>250000)throw new Error('Diagram is too large');
        for(var i=0;i<bytes.length;i++)binary+=String.fromCharCode(bytes[i]);
        config.src='data:image/svg+xml;base64,'+btoa(binary);
        f.srcdoc=parts[0].replace('__WP_IMAGE_DROPZONE_CONFIG__',function(){return JSON.stringify(config).replace(/</g,'\\u003c');});B.say('');
      }).catch(function(){if(current(f,spec))B.fail('The image labelling activity could not load. Try reloading the page.');});
    }
  });
})(WPB);
