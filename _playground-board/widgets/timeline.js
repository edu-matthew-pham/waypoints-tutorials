// Native shared chronological explorer. Dates are labels in author order, not an axis.
(function(B){
  'use strict';
  var active=null, modulePromise=null;
  function load(){
    if(!modulePromise){
      var url=new URL('shared/timeline.js',location.href);
      if(B.q.get('v'))url.searchParams.set('v',B.q.get('v'));
      modulePromise=import(url.href).then(function(mod){mod.registerTimeline();return mod;}).catch(function(e){modulePromise=null;throw e;});
    }
    return modulePromise;
  }
  function stop(){if(active)active.remove();active=null;B.el('board').setAttribute('role','img');}
  B.widget('timeline',{
    sections:['board'],label:function(){return 'Explore events in chronological order';},stop:stop,
    parse:function(spec){
      var events=spec.items.filter(function(item){return item.kind==='event';}).map(function(item){
        var parts=item.value.split('|').map(function(s){return s.trim();});
        if(parts.length!==3||parts.some(function(s,i){return !s||s.length>[60,120,1200][i];}))throw new Error('Use event: date | heading | detail');
        return {date:parts[0],heading:parts[1],detail:parts[2]};
      });
      if(events.length<2||events.length>12)throw new Error('Supply 2–12 events in chronological order.');
      spec.config={events:events};
    },
    start:function(){
      var spec=B.spec,board=B.el('board');stop();
      if(B.jsxBoard){JXG.JSXGraph.freeBoard(B.jsxBoard);B.jsxBoard=null;}
      var widget=document.createElement('wp-timeline'), seen=new Set();
      widget.style.cssText='height:100%;overflow:auto;display:block';
      active=widget;board.setAttribute('role','group');board.replaceChildren(widget);B.moved=false;
      function current(){return active===widget&&B.spec===spec&&widget.isConnected;}
      function report(state){
        if(!current())return;
        seen.add(state.index);
        B.post({scope:{vars:{event_index:state.index,event_count:state.count,visited_count:seen.size},points:{}}},'');
      }
      widget.addEventListener('timeline-change',function(event){if(current()){B.moved=true;report(event.detail);}});
      load().then(function(){if(current()){widget.configure(spec.config);report(widget.state);B.say('');}}).catch(function(err){if(current())B.fail(err.message);});
    }
  });
})(WPB);
