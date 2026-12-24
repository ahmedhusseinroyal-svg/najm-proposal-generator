(function(){
  var DATA={
    royal:{name:'Royal',pages:['assets/royal-profile-pages/page-1.jpg.txt','assets/royal-profile-pages/page-2.jpg.txt','assets/royal-profile-pages/page-3.jpg.txt','assets/royal-profile-pages/page-4.jpg.txt','assets/royal-profile-pages/page-5.jpg.txt','assets/royal-profile-pages/page-6.jpg.txt','assets/royal-profile-pages/page-7.jpg.txt','assets/royal-profile-pages/page-8.jpg.txt'],media:[
      {type:'video',src:'assets/royal-video/part-1.txt',parts:['assets/royal-video/part-1.txt','assets/royal-video/part-2.txt','assets/royal-video/part-3.txt','assets/royal-video/part-4.txt','assets/royal-video/part-5.txt','assets/royal-video/part-6.txt','assets/royal-video/part-7.txt','assets/royal-video/part-8.txt','assets/royal-video/part-9.txt','assets/royal-video/part-10.txt'],poster:'data:image/jpeg;base64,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',label:'Royal Video'},
      {type:'image',src:'assets/icon-royal-system.png',label:'Royal Developments'},
      {type:'image',src:'assets/capital-prime-bg-poster.jpg',label:'Capital Prime'},
      {type:'image',src:'assets/monark-bg-poster.jpg',label:'Monark'},
      {type:'image',src:'assets/najm-bg-poster.jpg',label:'NAJM'}
    ]},
    capital:{name:'Capital Prime',media:[
      {type:'video',src:'assets/capital-prime-bg-light.mp4',poster:'assets/capital-prime-bg-poster.jpg',label:'Capital Prime Video'},
      {type:'image',src:'assets/capital-prime-bg-poster.jpg',label:'Capital Prime'},
      {type:'image',src:'assets/capital-prime-logo.png',label:'Capital Prime Logo'}
    ]},
    monark:{name:'Monark',media:[
      {type:'video',src:'assets/monark-bg-full.mp4',poster:'assets/monark-bg-poster.jpg',label:'Monark Video'},
      {type:'image',src:'assets/monark-masterplan-numbered.jpg',label:'Master Plan'},
      {type:'image',src:'assets/monark-type-a-building.jpg',label:'Building A'},
      {type:'image',src:'assets/monark-type-b-building.jpg',label:'Building B'},
      {type:'image',src:'assets/monark-type-c-building.jpg',label:'Building C'},
      {type:'image',src:'assets/monark-townhouse-building.jpg',label:'Townhouse'}
    ]},
    najm:{name:'NAJM',media:[
      {type:'video',src:'assets/najm-bg-full.mp4',poster:'assets/najm-bg-poster.jpg',label:'NAJM Video'},
      {type:'image',src:'assets/najm-bg-poster.jpg',label:'NAJM'},
      {type:'image',src:'assets/najm-type-a-building.jpg',label:'Type A'},
      {type:'image',src:'assets/najm-type-b-building.jpg',label:'Type B'},
      {type:'image',src:'assets/najm-type-c-building.jpg',label:'Type C'},
      {type:'image',src:'assets/najm-star-house-terrace.jpg',label:'Star House Terrace'}
    ]}
  };
  var current='royal', customPdfFiles={}, customPdfNames={}, customMedia={}, forceBuiltInPdf={}, stageOpen=false, renderSeq=0, zoomLevels=[100,140,180,240], zoomIdx=0, pdfJsPromise=null;
  /* Saved files (Supabase): private bucket + metadata table, per project.
     Own client on the SAME shared auth storage key as the Hub sign-in, so
     the signed-in session is reused in both versions. Success is shown
     only after storage upload + table insert + reload verification. */
  var BO_SUPABASE_URL='https://fiqgnoqmddmloecmakzx.supabase.co';
  var BO_SUPABASE_KEY='sb_publishable_6PYp2lx7wzY9mAd6s6fgDg_hnxJkdnc';
  var BO_BUCKET='broker-orientation', BO_TABLE='broker_orientation_files', BO_MAX_BYTES=50*1024*1024;
  var boClient=null, boUser=null, boProfile=null, savedFiles=[], savedUrls={}, selectedSavedPdf={}, boBusy=false, boLoadError='', boStatusLockUntil=0;
  try{
    if(window.supabase&&window.supabase.createClient){
      boClient=window.supabase.createClient(BO_SUPABASE_URL,BO_SUPABASE_KEY,{
        auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:'hub-system-sales-auth'}
      });
    }
  }catch(e){boClient=null;}
  function boStatus(msg,lock){el('boStatus').textContent=msg;if(lock)boStatusLockUntil=Date.now()+8000;}
  function boTransientStatus(msg){if(Date.now()>=boStatusLockUntil)el('boStatus').textContent=msg;}
  function boIsAdmin(){return !!(boProfile&&boProfile.role==='admin'&&boProfile.active);}
  function boCanDelete(row){return !!(boUser&&row&&(row.uploaded_by===boUser.id||boIsAdmin()));}
  function savedFor(project,kind){
    return savedFiles.filter(function(r){return r.project===project&&(!kind||r.kind===kind);});
  }
  function setBusy(busy){
    boBusy=busy;
    ['boPdfInput','boMediaInput','boMediaPdfInput'].forEach(function(id){var n=el(id);if(n)n.disabled=busy;});
    document.querySelectorAll('.bo-add').forEach(function(n){n.classList.toggle('bo-disabled',busy);if(n.tagName==='BUTTON')n.disabled=busy;});
    var del=el('boSavedPdfDelete'); if(del)del.disabled=busy;
  }
  function loadSaved(){
    if(!boClient){boLoadError='Saved files are unavailable in this browser.';return Promise.resolve(false);}
    return boClient.auth.getSession().then(function(res){
      var session=res&&res.data?res.data.session:null;
      boUser=session?session.user:null;
      if(!boUser){boProfile=null;savedFiles=[];savedUrls={};boLoadError='';return false;}
      return boClient.from('profiles').select('id,role,active').eq('id',boUser.id).maybeSingle()
      .then(function(pr){
        boProfile=pr&&pr.data?pr.data:null;
        if(!boProfile||!boProfile.active){savedFiles=[];savedUrls={};boLoadError='Your Royal account is not active, so saved files cannot load.';return false;}
        return boClient.from(BO_TABLE).select('*').order('created_at',{ascending:false})
        .then(function(qr){
          if(qr.error)throw qr.error;
          savedFiles=qr.data||[]; boLoadError='';
          if(!savedFiles.length){savedUrls={};return true;}
          var paths=savedFiles.map(function(r){return r.storage_path;});
          return boClient.storage.from(BO_BUCKET).createSignedUrls(paths,3600).then(function(sr){
            savedUrls={};
            (sr.data||[]).forEach(function(item,i){
              if(item&&item.signedUrl)savedUrls[paths[i]]=item.signedUrl;
            });
            return true;
          });
        });
      });
    }).catch(function(err){
      savedFiles=[];savedUrls={};
      boLoadError='Saved files could not load. The server setup may not be done yet, or the connection failed.';
      return false;
    });
  }
  function safeName(name){
    var clean=String(name||'file').replace(/[^A-Za-z0-9._-]+/g,'-').replace(/^-+|-+$/g,'');
    return (clean||'file').slice(-120);
  }
  function newId(){
    if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){
      var r=Math.random()*16|0,v=c==='x'?r:(r&0x3|0x8);return v.toString(16);});
  }
  function kindOf(file){
    if(file.type==='application/pdf'||/\.pdf$/i.test(file.name))return 'pdf';
    if(/^video\//.test(file.type))return 'video';
    if(/^image\//.test(file.type))return 'image';
    return '';
  }
  function saveFile(file,project){
    var kind=kindOf(file);
    if(!kind)return Promise.reject(new Error('Unsupported file type.'));
    if(file.size>BO_MAX_BYTES)return Promise.reject(new Error(file.name+' is larger than 50 MB.'));
    if(!boClient||!boUser||!boProfile||!boProfile.active)
      return Promise.reject(new Error('Sign in with your active Royal account to save files on the server.'));
    var path=project+'/'+kind+'/'+boUser.id+'/'+newId()+'-'+safeName(file.name);
    return boClient.storage.from(BO_BUCKET).upload(path,file,{
      contentType:file.type||(kind==='pdf'?'application/pdf':'application/octet-stream'),upsert:false
    }).then(function(up){
      if(up.error)throw up.error;
      var row={project:project,kind:kind,file_name:file.name.slice(0,300),storage_path:path,
        mime_type:file.type||(kind==='pdf'?'application/pdf':'application/octet-stream'),
        size_bytes:file.size,uploaded_by:boUser.id};
      return boClient.from(BO_TABLE).insert(row).select().single().then(function(ins){
        if(ins.error){
          return boClient.storage.from(BO_BUCKET).remove([path]).then(function(){throw ins.error;});
        }
        return loadSaved().then(function(){
          var found=savedFiles.some(function(r){return r.id===ins.data.id;});
          if(!found)throw new Error('Save could not be verified on the server.');
          return ins.data;
        });
      });
    });
  }
  function deleteSaved(row){
    if(!boCanDelete(row)){boStatus('Only the person who added this file, or an admin, can delete it.');return Promise.resolve(false);}
    if(!window.confirm('Delete "'+row.file_name+'" from the server? It will disappear from both versions for everyone.'))
      return Promise.resolve(false);
    setBusy(true); boStatus('Deleting '+row.file_name+' from the server...');
    return boClient.from(BO_TABLE).delete().eq('id',row.id).select().then(function(dr){
      if(dr.error)throw dr.error;
      if(!dr.data||!dr.data.length)throw new Error('Delete was not allowed for this file.');
      return boClient.storage.from(BO_BUCKET).remove([row.storage_path]).then(function(sr){
        if(selectedSavedPdf[row.project]===row.id)delete selectedSavedPdf[row.project];
        return loadSaved().then(function(){
          setBusy(false); render();
          boStatus(sr.error
            ? row.file_name+' record was deleted, but storage cleanup failed. Tell your manager.'
            : row.file_name+' was deleted from the server.',true);
          return true;
        });
      });
    }).catch(function(err){
      setBusy(false);
      boStatus('Could not delete '+row.file_name+'. '+(err&&err.message?err.message:'Check your connection and try again.'));
      return false;
    });
  }

  function el(id){return document.getElementById(id);}
  function loadPartsVideo(item){
    if(item._blobUrl)return Promise.resolve(item._blobUrl);
    if(item._partsPromise)return item._partsPromise;
    item._partsPromise=Promise.all(item.parts.map(function(u){return fetch(u).then(function(r){if(!r.ok)throw new Error('part');return r.text();});}))
    .then(function(chunks){
      var b64=chunks.join('').replace(/\s/g,''),bin=atob(b64),bytes=new Uint8Array(bin.length);
      for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
      item._blobUrl=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}));
      return item._blobUrl;
    }).catch(function(err){item._partsPromise=null;throw err;});
    return item._partsPromise;
  }
  function mediaNode(item,controls,preview){
    if(item.type==='pdf'){var thumb=document.createElement('div');thumb.className='bo-pdf-thumb';thumb.textContent='PDF';thumb.setAttribute('aria-label',item.label||'PDF file');return thumb;}
    var node=document.createElement(item.type==='video'?'video':'img');
    node.alt=item.label||'';
    if(item.type==='video'){
      node.controls=preview?false:!!controls;if(preview){node.removeAttribute('controls');node.setAttribute('disablepictureinpicture','');node.dataset.boPreview='1';}node.loop=true;node.playsInline=true;
      node.muted=preview?true:!controls;
      node.autoplay=!!preview;
      node.preload=preview?'auto':'metadata';
      if(item.poster)node.poster=item.poster;
      node.setAttribute('aria-label',(item.label||'Video')+(preview?' preview — tap to show large in the 70% area':''));
    }
    function startPreview(){if(preview&&item.type==='video'){node.controls=false;node.removeAttribute('controls');node.muted=true;var pr=node.play();if(pr&&pr.catch)pr.catch(function(){});}}
    if(item.parts){
      if(item._blobUrl){node.src=item._blobUrl;startPreview();}
      else{
        if(!preview)boTransientStatus('Loading '+(item.label||'video')+'...');
        loadPartsVideo(item).then(function(url){
          node.src=url;
          if(preview)startPreview();
          else{var pr=node.play();if(pr&&pr.catch)pr.catch(function(){});}
        }).catch(function(){boStatus('Could not load '+(item.label||'video')+'. Check your connection and try again.',true);});
      }
    }else{node.src=item.src;startPreview();}
    return node;
  }
  function savedMediaItems(){
    return savedFor(current)
      .map(function(r){return {type:r.kind,src:savedUrls[r.storage_path]||'',label:r.file_name,savedRow:r};});
  }
  function builtInMediaKey(project,item){return 'broker-orientation-hidden-media-'+project+'-'+item.src+'-'+item.label;}
  function isBuiltInMediaHidden(project,item){try{return localStorage.getItem(builtInMediaKey(project,item))==='1';}catch(e){return false;}}
  function hideBuiltInMedia(project,item){try{localStorage.setItem(builtInMediaKey(project,item),'1');}catch(e){}}
  function allMedia(){return savedMediaItems().concat(customMedia[current]||[]).concat(DATA[current].media.filter(function(item){return !isBuiltInMediaHidden(current,item);}));}
  function selectMedia(index){
    var item=allMedia()[index]; if(!item)return;
    var main=el('boMediaMain'); main.innerHTML='';
    var surface=document.createElement('div');surface.className='bo-media-main-button';surface.setAttribute('role','button');surface.tabIndex=0;surface.dataset.boPreviewFix='top-overlay-v2';
    surface.title='Show large in the 70% area';
    surface.setAttribute('aria-label','Show '+(item.label||'media')+' large in the 70% area');
    surface.appendChild(mediaNode(item,false,true));
    if(item.type==='video'){var badge=document.createElement('span');badge.className='bo-play-badge bo-play-badge-main';badge.textContent='\u25B6';badge.setAttribute('aria-hidden','true');surface.appendChild(badge);}
    var hit=document.createElement('span');hit.className='bo-media-hit';hit.setAttribute('aria-hidden','true');surface.appendChild(hit);surface.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();openStage(item,index);},true);surface.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();openStage(item,index);}});
    main.appendChild(surface);
    Array.prototype.forEach.call(el('boMediaGrid').children,function(child,i){var b=child.querySelector('.bo-media-item')||child;b.classList.toggle('active',i===index);});
  }
  function hideStage(){
    stageOpen=false;
    var bar=el('boStageBar'),stage=el('boStage'),body=el('boStageBody');
    if(bar)bar.hidden=true; if(stage)stage.hidden=true; if(body)body.innerHTML='';
  }
  function openStage(item,index){
    if(!item)return;
    stageOpen=true; selectMedia(index);
    var mainVideo=el('boMediaMain').querySelector('video'); if(mainVideo)mainVideo.pause();
    el('boStageBar').hidden=false;
    el('boStageTitle').textContent=item.label||'File';
    el('boPdfTitle').textContent=item.label||DATA[current].name+' PDF';
    if(item.type==='pdf'){
      el('boStage').hidden=true; el('boStageBody').innerHTML='';
      el('boPdfEmpty').hidden=true; el('boPagesWrap').hidden=false;
      if(item.savedRow){
        selectedSavedPdf[current]=item.savedRow.id;
        delete customPdfFiles[current]; delete customPdfNames[current]; delete forceBuiltInPdf[current];
        el('boPdfRemove').hidden=true; renderSavedPdfBar(); renderPdf(DATA[current]);
      }else if(item.file){
        renderChosenPdf(item.file,++renderSeq,item.label,false);
      }else if(item.src){
        var seq=++renderSeq; boTransientStatus('Opening '+item.label+'...');
        fetch(item.src).then(function(r){if(!r.ok)throw new Error('download');return r.blob();})
        .then(function(blob){if(seq===renderSeq)renderChosenPdf(blob,seq,item.label,false);})
        .catch(function(){if(seq===renderSeq)boStatus('Could not open '+item.label+'. Check your connection and try again.');});
      }
    }else{
      ++renderSeq;
      el('boPagesWrap').hidden=true; el('boPdfEmpty').hidden=true; el('boStage').hidden=false;
      var body=el('boStageBody'); body.innerHTML='';
      Array.prototype.forEach.call(el('boMediaGrid').querySelectorAll('video'),function(v){v.pause();}); var node=mediaNode(item,true,false); body.appendChild(node);
      if(item.type==='video'){node.muted=false;var play=node.play();if(play&&play.catch)play.catch(function(){});}
    }
    boStatus((item.label||'File')+' is showing in the large 70% area. Use Back to PDF to return.');
    if(window.innerWidth<=900)el('boStageBar').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function closeStage(){
    hideStage();
    forceBuiltInPdf[current]=true; delete selectedSavedPdf[current];
    render();
    boStatus('Back to the '+DATA[current].name+' PDF.');
  }

  function setZoom(){el('boPages').style.setProperty('--bo-zoom',zoomLevels[zoomIdx]+'%');}
  function updatePageInfo(){
    var pages=el('boPages'), items=pages.querySelectorAll('.bo-page');
    if(!items.length){el('boPageInfo').textContent='Page 0 / 0';return;}
    var mid=pages.scrollTop+pages.clientHeight/2, best=0, bestDist=1e18;
    items.forEach(function(item,i){var c=item.offsetTop+item.offsetHeight/2,d=Math.abs(c-mid);if(d<bestDist){bestDist=d;best=i;}});
    el('boPageInfo').textContent='Page '+(best+1)+' / '+items.length;
  }
  function goPage(delta){
    var pages=el('boPages'), items=pages.querySelectorAll('.bo-page'); if(!items.length)return;
    var cur=parseInt((el('boPageInfo').textContent.match(/\d+/)||[1])[0],10)-1;
    var next=Math.max(0,Math.min(items.length-1,cur+delta));
    pages.scrollTo({top:items[next].offsetTop-12,behavior:'smooth'});
  }
  function pageFigure(node,index,total){
    var fig=document.createElement('figure');fig.className='bo-page';
    fig.appendChild(node);
    var cap=document.createElement('figcaption');cap.textContent=(index+1)+' / '+total;fig.appendChild(cap);
    return fig;
  }
  function showPages(){el('boPagesWrap').hidden=false;el('boPdfEmpty').hidden=true;setZoom();el('boPages').scrollTop=0;updatePageInfo();}
  function loadPdfJs(){
    if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);
    if(pdfJsPromise)return pdfJsPromise;
    pdfJsPromise=new Promise(function(resolve,reject){
      var sc=document.createElement('script');
      sc.src='assets/pdfjs/pdf.min.js';
      sc.onload=function(){
        if(!window.pdfjsLib){reject(new Error('PDF viewer unavailable'));return;}
        window.pdfjsLib.GlobalWorkerOptions.workerSrc='assets/pdfjs/pdf.worker.min.js';
        resolve(window.pdfjsLib);
      };
      sc.onerror=function(){pdfJsPromise=null;reject(new Error('PDF viewer unavailable'));};
      document.head.appendChild(sc);
    });
    return pdfJsPromise;
  }
  function renderChosenPdf(file,seq,label,saved){
    var pages=el('boPages'); pages.innerHTML='';
    boTransientStatus('Opening '+(label||file.name)+'...');
    loadPdfJs().then(function(pdfjs){return file.arrayBuffer().then(function(buf){return pdfjs.getDocument({data:buf}).promise;});})
    .then(function(doc){
      if(seq!==renderSeq)return;
      showPages();
      var chain=Promise.resolve();
      for(var n=1;n<=doc.numPages;n++)(function(pageNo){
        chain=chain.then(function(){
          if(seq!==renderSeq)return;
          return doc.getPage(pageNo).then(function(page){
            var base=page.getViewport({scale:1});
            var scale=Math.min(2,1400/base.width);
            var vp=page.getViewport({scale:scale});
            var canvas=document.createElement('canvas');canvas.width=vp.width;canvas.height=vp.height;
            return page.render({canvasContext:canvas.getContext('2d'),viewport:vp}).promise.then(function(){
              if(seq!==renderSeq)return;
              pages.appendChild(pageFigure(canvas,pageNo-1,doc.numPages));updatePageInfo();
            });
          });
        });
      })(n);
      return chain.then(function(){if(seq===renderSeq&&!boBusy)boTransientStatus((label||file.name)+(saved?' is saved on the server and open in the page.':' is open for this session only. It is not saved yet.'));});
    }).catch(function(){
      if(seq!==renderSeq)return;
      el('boPagesWrap').hidden=true;el('boPdfEmpty').hidden=false;
      el('boStatus').textContent='Could not open this PDF in the page. Check your connection and choose it again.';
    });
  }
  function renderPdf(data){
    var seq=++renderSeq, pages=el('boPages');
    pages.innerHTML='';
    if(customPdfFiles[current]){renderChosenPdf(customPdfFiles[current],seq,customPdfNames[current],false);return;}
    var savedPdfs=savedFor(current,'pdf');
    var chosen=null;
    savedPdfs.forEach(function(r){if(r.id===selectedSavedPdf[current])chosen=r;});
    if(!chosen&&savedPdfs.length&&!(forceBuiltInPdf[current]&&data.pages))chosen=savedPdfs[0];
    if(chosen){
      selectedSavedPdf[current]=chosen.id;
      var url=savedUrls[chosen.storage_path];
      if(!url){el('boPagesWrap').hidden=true;el('boPdfEmpty').hidden=false;boStatus('Saved PDF link could not be created. Refresh and try again.');return;}
      boTransientStatus('Loading saved PDF '+chosen.file_name+'...');
      fetch(url).then(function(r){if(!r.ok)throw new Error('download');return r.blob();})
      .then(function(blob){if(seq===renderSeq)renderChosenPdf(blob,seq,chosen.file_name,true);})
      .catch(function(){if(seq===renderSeq)boStatus('Could not load saved PDF '+chosen.file_name+'. Check your connection and refresh.');});
      return;
    }
    if(data.pages&&data.pages.length){
      el('boStatus').textContent='Loading '+data.name+' PDF pages...';
      data.pages.forEach(function(src,i){
        var img=document.createElement('img');img.alt=data.name+' profile page '+(i+1);
        img.loading=i===0?'eager':'lazy';
        pages.appendChild(pageFigure(img,i,data.pages.length));
        fetch(src).then(function(r){if(!r.ok)throw new Error('page');return r.text();}).then(function(t){
          if(seq!==renderSeq)return;
          img.src='data:image/jpeg;base64,'+t.replace(/\s/g,'');
          if(i===0)el('boStatus').textContent=data.name+' PDF is open in the page.';
        }).catch(function(){if(seq===renderSeq)el('boStatus').textContent='Could not load '+data.name+' PDF page '+(i+1)+'. Check your connection and refresh.';});
      });
      showPages();return;
    }
    el('boPagesWrap').hidden=true;el('boPdfEmpty').hidden=false;updatePageInfo();
  }
  function renderSavedPdfBar(){
    var bar=el('boSavedBar'), select=el('boSavedPdf'), del=el('boSavedPdfDelete');
    if(!bar||!select||!del)return;
    var pdfs=savedFor(current,'pdf');
    select.innerHTML='';
    var base=document.createElement('option');base.value='';
    base.textContent=DATA[current].pages?'Built-in '+DATA[current].name+' PDF':'No saved PDF selected';
    select.appendChild(base);
    pdfs.forEach(function(r){
      var opt=document.createElement('option');opt.value=r.id;opt.textContent=r.file_name;
      select.appendChild(opt);
    });
    var chosen=null;
    pdfs.forEach(function(r){if(r.id===selectedSavedPdf[current])chosen=r;});
    if(!chosen&&pdfs.length&&!customPdfFiles[current]&&!(forceBuiltInPdf[current]&&DATA[current].pages))chosen=pdfs[0];
    select.value=chosen?chosen.id:'';
    del.hidden=!(chosen&&boCanDelete(chosen));
    del.disabled=boBusy;
    bar.hidden=!pdfs.length&&!boLoadError;
    var note=el('boSavedNote');
    if(note)note.textContent=boLoadError||(boUser
      ? pdfs.length+' saved PDF'+(pdfs.length===1?'':'s')+' on the server for '+DATA[current].name+'.'
      : 'Sign in to see and save files on the server.');
  }
  function render(){
    hideStage();
    var data=DATA[current];
    document.querySelectorAll('[data-bo-project]').forEach(function(tab){tab.classList.toggle('active',tab.getAttribute('data-bo-project')===current);});
    el('boPdfTitle').textContent=data.name+' PDF';
    el('boPdfEmptyTitle').textContent=data.name+' PDF';
    el('boMediaTitle').textContent=data.name+' Media';
    el('boPdfRemove').hidden=!customPdfFiles[current];
    renderSavedPdfBar();
    renderPdf(data);
    var grid=el('boMediaGrid'); grid.innerHTML='';
    var savedCount=savedMediaItems().length;
    var customCount=(customMedia[current]||[]).length;
    allMedia().forEach(function(item,index){
      var wrap=document.createElement('div');wrap.className='bo-media-wrap';
      var button=document.createElement('button');button.type='button';button.className='bo-media-item';
      button.appendChild(mediaNode(item,false,true));
      if(item.type==='video'){var badge=document.createElement('span');badge.className='bo-play-badge';badge.textContent='\u25B6';badge.setAttribute('aria-hidden','true');button.appendChild(badge);}
      var label=document.createElement('span');label.textContent=item.label;button.appendChild(label);var hit=document.createElement('span');hit.className='bo-media-hit';hit.setAttribute('aria-hidden','true');button.appendChild(hit);
      button.title='Show large in the 70% area';
      button.addEventListener('click',function(){openStage(item,index);});
      wrap.appendChild(button);
      var del=document.createElement('button');del.type='button';del.className='bo-media-delete';del.textContent='Delete';
      if(item.savedRow&&boCanDelete(item.savedRow)){
        del.title='Delete from server';del.setAttribute('aria-label','Delete '+item.label+' from server');
        (function(row){del.addEventListener('click',function(ev){ev.stopPropagation();deleteSaved(row);});})(item.savedRow);
      }else if(item.savedRow){
        del.title='Only the person who added this file, or an admin, can delete it';
        del.setAttribute('aria-label','Delete '+item.label);
        del.addEventListener('click',function(ev){ev.stopPropagation();boStatus('Only the person who added this media, or an admin, can delete it from the server.',true);});
      }else if(index>=savedCount&&index<savedCount+customCount){
        del.title='Delete added media';del.setAttribute('aria-label','Delete '+item.label);
        (function(idx,name){del.addEventListener('click',function(ev){ev.stopPropagation();var removed=customMedia[current].splice(idx,1)[0];if(removed&&removed.src)URL.revokeObjectURL(removed.src);render();boStatus(name+' was deleted.',true);});})(index-savedCount,item.label);
      }else{
        del.title='Hide this built-in media on this device';del.setAttribute('aria-label','Delete '+item.label+' from this device');
        (function(builtIn,project){del.addEventListener('click',function(ev){ev.stopPropagation();
          if(!window.confirm('Delete "'+builtIn.label+'" from this device? This is built-in project media, so it is not deleted from the server and will still appear on other devices.'))return;
          hideBuiltInMedia(project,builtIn);render();
          boStatus(builtIn.label+' was deleted from this device. Built-in media is not stored on the server.',true);
        });})(item,current);
      }
      wrap.appendChild(del);
      grid.appendChild(wrap);
    });
    selectMedia(0);
    try{el('boNotes').value=localStorage.getItem('broker-orientation-notes-'+current)||'';}catch(e){el('boNotes').value='';}
  }
  document.querySelectorAll('[data-bo-project]').forEach(function(tab){
    tab.addEventListener('click',function(){current=tab.getAttribute('data-bo-project');render();});
  });
  el('boPdfInput').addEventListener('change',function(event){
    var file=event.target.files&&event.target.files[0]; event.target.value=''; if(!file||boBusy)return;
    if(file.type&&file.type!=='application/pdf'&&!/\.pdf$/i.test(file.name)){el('boStatus').textContent='Please choose a PDF file.';return;}
    var project=current;
    delete forceBuiltInPdf[project];
    customPdfFiles[project]=file; customPdfNames[project]=file.name; render();
    setBusy(true); boStatus('Saving '+file.name+' on the server...');
    saveFile(file,project).then(function(row){
      delete customPdfFiles[project]; delete customPdfNames[project];
      selectedSavedPdf[project]=row.id; setBusy(false); render();
      boStatus(file.name+' was saved on the server for '+DATA[project].name+'. It will appear in both versions.',true);
    }).catch(function(err){
      setBusy(false);
      boStatus(file.name+' was NOT saved. '+(err&&err.message?err.message:'Check your connection.')+' It is open for this session only.');
    });
  });
  el('boSavedPdf').addEventListener('change',function(event){
    var id=event.target.value;
    if(id){selectedSavedPdf[current]=id;delete forceBuiltInPdf[current];} else {delete selectedSavedPdf[current];forceBuiltInPdf[current]=true;}
    delete customPdfFiles[current]; delete customPdfNames[current];
    render();
  });
  el('boSavedPdfDelete').addEventListener('click',function(){
    var row=null;
    savedFor(current,'pdf').forEach(function(r){if(r.id===selectedSavedPdf[current])row=r;});
    if(row)deleteSaved(row);
  });
  el('boPdfRemove').addEventListener('click',function(){
    var removed=customPdfNames[current]||'Uploaded PDF';
    delete customPdfFiles[current]; delete customPdfNames[current]; el('boPdfInput').value=''; render();
    el('boStatus').textContent=removed+' was removed from this session.';
  });
  ['boAddPdfBtn','boAddPdfEmptyBtn'].forEach(function(id){var b=el(id);if(b)b.addEventListener('click',function(){if(boBusy){boStatus('Please wait, a file is still saving.');return;}el('boPdfInput').click();});});
  var addMediaBtn=el('boAddMediaBtn');
  if(addMediaBtn)addMediaBtn.addEventListener('click',function(){if(boBusy){boStatus('Please wait, a file is still saving.');return;}el('boMediaInput').click();});
  var addMediaPdfBtn=el('boAddMediaPdfBtn');
  if(addMediaPdfBtn)addMediaPdfBtn.addEventListener('click',function(){if(boBusy){boStatus('Please wait, a file is still saving.');return;}el('boMediaPdfInput').click();});
  function handleMediaFiles(event){
    var files=Array.prototype.slice.call(event.target.files||[]); event.target.value=''; if(!files.length||boBusy)return;
    var project=current;
    if(!customMedia[project])customMedia[project]=[];
    var valid=files.filter(function(f){return kindOf(f);});
    if(!valid.length){el('boStatus').textContent='Please choose image, video or PDF files.';return;}
    var previews=valid.map(function(file){
      var item={type:kindOf(file),src:URL.createObjectURL(file),label:file.name,custom:true,file:file};
      customMedia[project].unshift(item); return item;
    });
    render();
    setBusy(true); boStatus('Saving '+valid.length+' media file'+(valid.length>1?'s':'')+' on the server...');
    var saved=0, failed=[];
    var chain=Promise.resolve();
    valid.forEach(function(file,i){
      chain=chain.then(function(){
        return saveFile(file,project).then(function(){
          saved++;
          var idx=customMedia[project].indexOf(previews[i]);
          if(idx>=0){URL.revokeObjectURL(previews[i].src);customMedia[project].splice(idx,1);}
        }).catch(function(err){failed.push(file.name+': '+(err&&err.message?err.message:'save failed'));});
      });
    });
    chain.then(function(){
      setBusy(false); render();
      if(saved&&!failed.length)boStatus(saved+' media file'+(saved>1?'s were':' was')+' saved on the server for '+DATA[project].name+'. They will appear in both versions.',true);
      else if(saved)boStatus(saved+' saved on the server. NOT saved: '+failed.join(' · ')+' (still shown for this session only).');
      else boStatus('Media was NOT saved. '+failed.join(' · ')+' Shown for this session only.');
    });
  }
  el('boMediaInput').addEventListener('change',handleMediaFiles);
  el('boMediaPdfInput').addEventListener('change',handleMediaFiles);
  el('boNotes').addEventListener('input',function(){
    try{localStorage.setItem('broker-orientation-notes-'+current,el('boNotes').value);}catch(e){}
  });
  el('boStageBack').addEventListener('click',closeStage);
  el('boStageFull').addEventListener('click',function(){
    var target=el('boStage').hidden?el('boPagesWrap'):el('boStage');
    if(target.requestFullscreen)target.requestFullscreen();
  });
  el('boFullscreen').addEventListener('click',function(){
    var shell=el('brokerOrientationShell');
    if(shell.requestFullscreen)shell.requestFullscreen();
  });
  el('boPages').addEventListener('scroll',function(){window.requestAnimationFrame(updatePageInfo);});
  el('boPrevPage').addEventListener('click',function(){goPage(-1);});
  el('boNextPage').addEventListener('click',function(){goPage(1);});
  el('boZoomIn').addEventListener('click',function(){zoomIdx=Math.min(zoomLevels.length-1,zoomIdx+1);setZoom();});
  el('boZoomOut').addEventListener('click',function(){zoomIdx=Math.max(0,zoomIdx-1);setZoom();});
  el('boZoomFit').addEventListener('click',function(){zoomIdx=0;setZoom();el('boPages').scrollLeft=0;});
  render();
  loadSaved().then(function(){render();});
  if(boClient&&boClient.auth.onAuthStateChange){
    boClient.auth.onAuthStateChange(function(){loadSaved().then(function(){render();});});
  }
})();
