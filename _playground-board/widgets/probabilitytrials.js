// Shared fair-event trial simulator; leave richer chance/events boards in place.
(function(B){
  'use strict';
  var active=null, modulePromise=null;
  function load(){
    if(!modulePromise){
      var url=new URL('shared/probability-trials.js',location.href);
      if(B.q.get('v'))url.searchParams.set('v',B.q.get('v'));
      modulePromise=import(url.href).then(function(mod){mod.registerProbabilityTrials();}).catch(function(e){modulePromise=null;throw e;});
    }
    return modulePromise;
  }
  function stop(){
    if(active)active.remove();
    active=null;
    B.el('board').setAttribute('role','img');
  }
  B.widget('probabilitytrials',{
    sections:['board'],label:function(){return 'Explore a fair event';},stop:stop,
    parse:function(spec){
      var outcomes=(spec.outcomes||'1,2,3,4,5,6').split(',').map(function(s){return s.trim();});
      var target=spec.target==='none'?[]:(spec.target||outcomes[outcomes.length-1]).split(',').map(function(s){return s.trim();});
      var seed=spec.seed==null?null:Number(spec.seed);
      if(outcomes.length<2||outcomes.length>12||new Set(outcomes).size!==outcomes.length||outcomes.some(function(s){return !s||s.length>40;})||target.some(function(s){return !outcomes.includes(s);})||(seed!==null&&!Number.isSafeInteger(seed)))throw new Error('Use 2–12 distinct outcomes, a target drawn from them (or none), and an optional integer seed.');
      spec.config={outcomes:outcomes,target:target,seed:seed,locked:spec.locked==='on'};
    },
    start:function(){
      var spec=B.spec,board=B.el('board');stop();
      if(B.jsxBoard){JXG.JSXGraph.freeBoard(B.jsxBoard);B.jsxBoard=null;}
      var widget=document.createElement('wp-probability-trials');
      active=widget;board.setAttribute('role','group');board.replaceChildren(widget);B.moved=false;
      function current(){return active===widget&&B.spec===spec&&widget.isConnected;}
      function report(state){
        if(!current())return;
        B.moved=state.trials>0;
        B.post({scope:{vars:{t:state.trials,n:state.successes,p:state.probability,f:state.relativeFrequency??-1,event_mask:state.outcomes.reduce(function(mask,label,i){return mask+(state.target.includes(label)?2**i:0);},0)},points:{}}},state.trials+' trials');
      }
      widget.addEventListener('trial-change',function(event){report(event.detail);});
      load().then(function(){if(current()){widget.configure(spec.config);report(widget.state);B.say('Select an event and run trials.');}}).catch(function(err){if(current())B.fail(err.message);});
    }
  });
})(WPB);
