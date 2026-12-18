// Small shared spreadsheet grid. The full sheet board continues to support sheet-specific teaching tools.
(function(B){
  'use strict';
  var active=null, modulePromise=null;
  function load(){
    if(!modulePromise){
      var url=new URL('shared/sheet-grid.js',location.href);
      if(B.q.get('v'))url.searchParams.set('v',B.q.get('v'));
      modulePromise=import(url.href).then(function(mod){mod.registerSheetGrid();}).catch(function(e){modulePromise=null;throw e;});
    }
    return modulePromise;
  }
  function stop(){if(active)active.remove();active=null;B.el('board').setAttribute('role','img');}
  B.widget('sharedsheet',{
    sections:['board'],label:function(){return 'Explore a spreadsheet';},stop:stop,
    parse:function(spec){
      var cols=Number(spec.cols||4),rows=Number(spec.rows||4),cells={};
      if(!Number.isInteger(cols)||cols<1||cols>12||!Number.isInteger(rows)||rows<1||rows>30)throw new Error('Use 1–12 columns and 1–30 rows.');
      function valid(k){return /^[A-L](?:[1-9]|[12][0-9]|30)$/.test(k)&&k.charCodeAt(0)-65<cols&&Number(k.slice(1))<=rows;}
      spec.items.filter(function(i){return i.kind==='cell';}).forEach(function(i){
        var k=(i.name||'').toUpperCase();if(!valid(k)||i.value.length>256||Object.hasOwn(cells,k))throw new Error('Invalid or duplicate cell '+k);
        cells[k]=i.value;
      });
      var editable=spec.edit==='none'?[]:spec.edit?spec.edit.split(',').map(function(k){return k.trim().toUpperCase();}):null;
      if(editable&&editable.some(function(k){return !valid(k);}))throw new Error('List editable cells individually, e.g. B2, D3.');
      spec.config={cols:cols,rows:rows,cells:cells,editable:editable};
    },
    start:function(){
      var spec=B.spec,board=B.el('board');stop();
      if(B.jsxBoard){JXG.JSXGraph.freeBoard(B.jsxBoard);B.jsxBoard=null;}
      var widget=document.createElement('wp-sheet-grid');active=widget;board.setAttribute('role','group');board.replaceChildren(widget);B.moved=false;
      function current(){return active===widget&&B.spec===spec&&widget.isConnected;}
      function report(state){
        if(!current())return;
        var vars={n_formulas:0,n_errors:0};
        Object.entries(state.values).forEach(function(pair){
          var k=pair[0],result=pair[1],formula=(state.cells[k]||'').startsWith('=');
          vars['f_'+k]=formula?1:0;if(formula)vars.n_formulas++;
          if(result.err)vars.n_errors++;else if(typeof result.v==='number'&&Number.isFinite(result.v))vars['c_'+k]=result.v;
        });
        B.post({scope:{vars:vars,points:{}}},vars.n_formulas+' formulas');
      }
      widget.addEventListener('sheet-change',function(e){if(current()){B.moved=e.detail.action==='edit';report(e.detail);}});
      load().then(function(){if(current()){widget.configure(spec.config);report(widget.state);B.say('Select a cell to view or edit its contents.');}}).catch(function(err){if(current())B.fail(err.message);});
    }
  });
})(WPB);
