// Optional shared image and text identification. Only primitive attempt results leave the sandbox.
(function(B){
  'use strict';
  var frame=null,activeSpec=null,attempts=0,cache={};
  var modes={image:{asset:'identify-hotspots',marker:'__WP_IDENTIFY_HOTSPOTS_CONFIG__',title:'Image identification'},text:{asset:'text-identification',marker:'__WP_TEXT_IDENTIFICATION_CONFIG__',title:'Text identification'}};
  function get(path,format){
    var url=new URL(path,location.href);if(B.q.get('v'))url.searchParams.set('v',B.q.get('v'));
    return fetch(url,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r[format]();});
  }
  function asset(mode){
    if(!cache[mode.asset])cache[mode.asset]=get('shared/'+mode.asset+'.html','text').then(function(html){
      if(!html.includes(mode.marker))throw new Error('Missing identification configuration');return html;
    }).catch(function(err){delete cache[mode.asset];throw err;});
    return cache[mode.asset];
  }
  function current(f,spec){return f===frame&&spec===B.spec&&spec===activeSpec&&f.isConnected;}
  function post(correct){B.post({scope:{vars:{identify_correct:correct?1:0,n_attempts:attempts},points:{}}},correct?'Correct':'');}
  function stop(){if(frame)frame.remove();frame=null;activeSpec=null;B.el('board').setAttribute('role','img');}
  window.addEventListener('message',function(event){
    if(!frame||!current(frame,activeSpec)||event.source!==frame.contentWindow||event.origin!=='null')return;
    var data=event.data;if(!data||typeof data!=='object')return;
    if(data.name==='attempts'&&Number.isSafeInteger(data.value)&&data.value>=0)attempts=data.value;
    if(data.name==='correct'&&typeof data.value==='boolean'){B.moved=true;post(data.value);}
  });
  B.widget('identify',{
    sections:['board'],label:function(){return 'Identify the targets';},stop:stop,
    parse:function(spec){if(!Object.hasOwn(modes,spec.mode)||!/^[a-z0-9][a-z0-9-]{0,63}$/.test(spec.activity||''))throw new Error('Use mode: image or text and a local activity name.');},
    start:function(){
      var spec=B.spec,mode=modes[spec.mode],board=B.el('board');stop();
      if(B.jsxBoard){JXG.JSXGraph.freeBoard(B.jsxBoard);B.jsxBoard=null;}
      var f=document.createElement('iframe');f.title=mode.title;f.setAttribute('sandbox','allow-scripts');f.setAttribute('referrerpolicy','no-referrer');f.style.cssText='width:100%;height:100%;display:block;border:0;border-radius:10px;background:#fff';
      frame=f;activeSpec=spec;attempts=0;B.moved=false;board.setAttribute('role','group');board.replaceChildren(f);B.say('Loading activity…');post(false);
      var base='shared/identification/'+spec.activity;
      Promise.all([asset(mode),get(base+'.json','json'),spec.mode==='image'?get(base+'.svg','arrayBuffer'):null]).then(function(parts){
        if(!current(f,spec))return;
        var config=parts[1];
        if(parts[2]){
          var bytes=new Uint8Array(parts[2]),binary='';
          if(bytes.length>250000)throw new Error('Diagram is too large');
          for(var i=0;i<bytes.length;i++)binary+=String.fromCharCode(bytes[i]);
          config.src='data:image/svg+xml;base64,'+btoa(binary);
        }
        f.srcdoc=parts[0].replace(mode.marker,function(){return JSON.stringify(config).replace(/</g,'\\u003c');});B.say('');
      }).catch(function(){if(current(f,spec))B.fail('The identification activity could not load. Try reloading the page.');});
    }
  });
})(WPB);
