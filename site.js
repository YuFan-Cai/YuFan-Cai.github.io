'use strict';
// Page content and links work offline. Optional analytics load separately.
const one = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
let cn = false, sceneIndex = 0;
const t = (en,zh) => cn ? zh : en;
const pcnetRepository = 'https://github.com/YuFan-Cai/PCNet';
const pcnetPreprint = 'papers/PCNet.pdf';
const d4Repository = 'https://github.com/YuFan-Cai/D4-GIG';
const d4Preprint = 'papers/D4-GIG.pdf';
const noiseRepo = 'https://github.com/YuFan-Cai/NoiseNet-CFLF';
const snetRepo = 'https://github.com/YuFan-Cai/SNet-X';
const papers = [
  {key:'Cai2026PCNet',venue:'PCNet',year:2026,preprint:true,
   title:'PCNet: Learning from Pixelwise Distribution Changes for SAR Flood Mapping',
   authors:['YuFan Cai','JingYuan Wang','YuCheng Huang','Nur Mohammad Farda','Josaphat Tetuko Sri Sumantyo','Projo Danoedoro'],
   url:pcnetPreprint,code:pcnetRepository},
  {key:'Cai2026D4GIG',venue:'D4-GIG',year:2026,preprint:true,
   title:'Gamma-Split Learning of the General 𝒢 Model for SAR Intensity Fields',
   authors:['YuFan Cai','JingYuan Wang','YuCheng Huang','Nur Mohammad Farda','Josaphat Tetuko Sri Sumantyo','Projo Danoedoro'],
   url:d4Preprint,code:d4Repository},
  {key:'Cai2026NoiseNet',venue:'IEEE · Access',year:2026,accepted:true,
   title:'NoiseNet-CFLF: Waveform Generation for Improved Range Focusing in Pulsed Noise Radar',
   authors:['YuFan Cai','Jing-Yuan Wang','Yuki Yoshimoto','YuCheng Huang','Nur Mohammad Farda','Josaphat Tetuko Sri Sumantyo'],
   journal:'IEEE Access',doi:'10.1109/ACCESS.2026.3766689',code:noiseRepo},
  {key:'Ibrahim2024Speckle',venue:'IEICE · ComEX',year:2024,
   title:'Speckle correction filter based on spatial polarimetric coherence for full polarimetric synthetic aperture radar image',
   authors:['Muhammad Hamka Ibrahim','Subuh Pramono','Jing-Yuan Wang','Yu-Fan Cai','Feri Adriyanto','Josaphat Tetuko Sri Sumantyo'],
   journal:'IEICE Communications Express',volume:'13',number:'10',pages:'413--416',doi:'10.23919/comex.2024XBL0125'},
  {key:'Cai2023PolSAR',venue:'IGARSS',publisher:'IEEE',year:2023,
   title:'PolSAR Despeckling Neural Network Based on Local Texture Filters',
   authors:['YuFan Cai','Josaphat Tetuko Sri Sumantyo'],
   book:'IGARSS 2023 – 2023 IEEE International Geoscience and Remote Sensing Symposium',
   pages:'8018--8021',doi:'10.1109/IGARSS52108.2023.10282109',code:snetRepo},
  {key:'Ibrahim2023ISAR',venue:'APSAR',publisher:'IEEE',year:2023,
   title:'Scattering Analysis of Polarimetric Inverse SAR Image using Scale Model under Vegetation Canopy',
   authors:['Muhammad Hamka Ibrahim','Hisato Kashihara','Muhammad Arif Munandar','Jing-Yuan Wang','Yuta Izumi','Josaphat Tetuko Sri Sumantyo','Subuh Pramono','YuFan Cai'],
   book:'2023 8th Asia-Pacific Conference on Synthetic Aperture Radar (APSAR)',
   pages:'1--4',doi:'10.1109/APSAR58496.2023.10389013'},
  {key:'Chen2023NoiseLFM',venue:'JSPRS',year:2023,
   title:'Low Sidelobe Noise-LFM Radar Waveform Design',
   authors:['KeDi Chen','Josaphat Tetuko Sri Sumantyo','YuFan Cai'],
   book:'Proceedings of the 2023 Spring Conference of the Japan Society of Photogrammetry and Remote Sensing',
   pages:'85--88',url:'https://www.jsprs.jp/conf/2023/spring/JSPRS_23Spring_Program_20230511.pdf#page=2'},
  {key:'Cai2021Phase',venue:'IEICE · SANE',year:2021,
   title:'Mitigation of Atmospheric Phase Screen effect in InSAR based on Complex Deep Learning Model',
   authors:['YuFan Cai','Josaphat Tetuko Sri Sumantyo','KeDi Chen'],
   report:'SANE2021-68',pages:'29--34',url:'https://ken.ieice.org/ken/paper/20211216oC6g/eng/'},
  {key:'Cai2021SDNet',venue:'APSAR',publisher:'IEEE',year:2021,
   title:'Despeckling of Synthetic Aperture Radar Image using Deep-Learning Model',
   authors:['YuFan Cai','Josaphat Tetuko Sri Sumantyo'],
   book:'2021 7th Asia-Pacific Conference on Synthetic Aperture Radar (APSAR)',
   pages:'1--6',doi:'10.1109/APSAR52370.2021.9688432'},
  {key:'Cai2021Lane',venue:'SCN',publisher:'Hindawi',year:2021,
   title:'Lane Detection Based on Adaptive Network of Receptive Field',
   authors:['YuFan Cai','YanYan Zhang','ChengSheng Pan'],
   journal:'Security and Communication Networks',volume:'2021',articleId:'6618459',
   pages:'1--13',doi:'10.1155/2021/6618459'}
];
const scenes=[
  ['galveston','Galveston Bay, Texas','得克萨斯州 · 加尔维斯顿湾'],
  ['houston','Lake Houston, Texas','得克萨斯州 · 休斯顿湖'],
  ['trinity','Trinity River, Texas','得克萨斯州 · 特里尼蒂河']
];
const panel=one('#panel');
const nav=one('#nav');
// Leave a human-readable fallback without JavaScript. Assemble the address
// only on request to reduce simple scraping of static mailto links.
function setupContact(){
  if(!one('#mail-fallback'))return;
  const [user,domain,suffix]=all('#mail-fallback bdi').map(part=>part.textContent);
  const address=()=>user+'@'+domain+'.'+suffix;
  const show=one('#show-email'),link=one('#address'),copy=one('#copy-email');
  const status=one('#mail-status');
  one('#mail-fallback').remove();
  show.hidden=false;
  one('#compose').onclick=e=>{
    e.preventDefault();
    location.href='mailto:'+address();
  };
  show.onclick=()=>{
    link.textContent=address();
    link.href='mailto:'+link.textContent;
    show.hidden=true;
    link.hidden=copy.hidden=false;
    link.focus({preventScroll:true});
  };
  copy.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(link.textContent);
      status.textContent=t('Copied','已复制');
    }catch{
      const range=document.createRange();
      range.selectNodeContents(link);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent=t('Address selected. Copy it manually.','已选中邮箱，请手动复制。');
    }
  };
}
setupContact();
function showPrivacy(){
  if(location.hash==='#privacy' && one('#privacy'))one('#privacy').open=true;
}
window.addEventListener('hashchange',showPrivacy);
showPrivacy();
function toggleMenu(state){
  nav.classList.toggle('open',state);
  one('#menu').setAttribute('aria-expanded',String(state));
}
one('#menu').onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu')) toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);one('#menu').focus()}
});
function markCurrent(){
  const links=all('#nav a');
  let visible=links.filter(link=>one(link.hash).getBoundingClientRect().top<=innerHeight*.34).pop()||links[0];
  if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-3)
    visible=links.find(a=>a.hash===location.hash&&a.hash==='#software')||links[links.length-1];
  for(const link of links){
    if(link===visible)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',markCurrent,{passive:true});
window.addEventListener('hashchange',markCurrent);
window.addEventListener('resize',markCurrent);
function showScene(step){
  sceneIndex=(sceneIndex+step+scenes.length)%scenes.length;
  const [file,en,zh]=scenes[sceneIndex];
  const im=one('#scene-img');
  im.src='assets/'+file+'.webp';
  im.alt=one('#place').textContent=t(en,zh);
}
one('#prev').onclick=()=>showScene(-1);
one('#next').onclick=()=>showScene(1);
function modal(label,title,body,lightbox=false){
  panel.classList.toggle('lightbox',lightbox);
  one('#panel-label').textContent=label;
  one('#panel-body').innerHTML='<h2 id="panel-title"></h2>'+body;
  one('#panel-title').textContent=title;
  panel.showModal();
  one('#close').focus({preventScroll:true});
  panel.scrollTop=0;
}
one('#close').onclick=()=>panel.close();
panel.addEventListener('click',e=>{
  const r=panel.getBoundingClientRect();
  if(e.target===panel&&(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right))panel.close();
});
one('#zoom').onclick=()=>{
  const im=one('#scene-img');
  modal('Sentinel-1A   /   VV + VH', im.alt,
    '<img src="'+im.getAttribute('src')+'" alt="'+im.alt+'"><p>'+
    t('20 May 2017. This false-color view combines multilooked VV and VH radar intensities. Colors represent radar returns, not visible light.',
      '2017 年 5 月 20 日。这幅伪彩色影像由多视处理后的 VV 和 VH 雷达强度合成，颜色反映不同极化通道中的雷达回波。')+
    ' <a href="https://dataspace.copernicus.eu/">Contains modified Copernicus Sentinel data 2017.</a></p>',true);
};
function topic(index){
  const title=t('Research','研究方向');
  const link=(href,en,zh)=>'<a class="textlink" href="'+href+'">'+t(en,zh)+icon('out')+'</a>';
  const p=(en,zh)=>'<p>'+t(en,zh)+'</p>';
  const note=(en,zh)=>'<p class="note">'+t(en,zh)+'</p>';
  if(index===0){
    modal(title,t('D4-GIG and SAR random fields','D4-GIG 与 SAR 随机场'),
      '<div class="illustration"><img src="assets/densities.svg" alt="'+t('Three distributions with the same mean','均值相同的三种分布')+'"></div>'+
      p('A smooth surface and a patchwork of scatterers can have similar average returns. The curves above share a mean of one, yet the probability of observing a very weak or strong return differs widely.',
      '平滑表面与多种散射体组成的区域可能有相近的平均回波。图中三条曲线的均值均为 1，但它们出现极弱或极强回波的概率明显不同。')+
      p('D4-GIG estimates a distribution of latent backscatter at each pixel from a single SAR acquisition. Complementary Gamma splits provide a training signal without clean SAR targets. The posterior mean gives a reconstruction, while the distribution also describes the spread of plausible backscatter values.',
      'D4-GIG 从单次 SAR 观测中估计各像素潜在后向散射的分布。互补 Gamma 分裂无需干净的 SAR 参考影像即可提供训练信号。后验均值可以重构强度，分布还描述了各像素可能的后向散射取值及其离散程度。')+
      note('The example shows three inverse Gaussian densities from the GIG family. The curves are analytical illustrations.','图示为广义逆高斯分布族中三种逆高斯密度的解析曲线，仅作示意。')+
      '<div class="resource-links">'+link(d4Preprint,'Preprint with supplement','预印本及补充材料')+
        link(d4Repository,'D4-GIG on GitHub','D4-GIG 代码库')+'</div>');
    return;
  }
  if(index===3){
    modal(title,t('Noise Radar Waveform Design','噪声雷达波形设计'),
      '<div class="illustration"><img src="assets/noisenet.svg" alt="'+t('A noise-like transmit signal on the left and a sharp peak at zero delay offset on the right','左图为噪声状发射波形，右图为相对时延为零处的聚焦主峰')+'"></div>'+
      p('Two waveform–filter pairs with similar responses in an ideal simulation can differ in how clearly the target stands out against receiver noise. NoiseNet-CFLF jointly optimizes the transmit waveform and receive filter to minimize the expected range focusing error under noise while respecting spectral constraints.',
        '即使两种波形搭配各自的接收滤波器后能在理想条件下产生相似的聚焦响应，接收机噪声对它们的影响也可能不同。为此，NoiseNet-CFLF 在给定的频谱约束下联合优化发射波形与接收滤波器，以降低噪声条件下的平均距离聚焦误差。')+
      p('Adjusting the training objective lets the same network architecture meet different operating requirements. For moving targets, a Doppler consistency term helps retain power at the target delay as the echo shifts in frequency. For radars sharing a site, a diversity term helps one trained model generate multiple distinguishable waveform–filter pairs, reducing the need to optimize each pair separately.',
        '只需调整训练目标，同一网络架构就能适应不同的雷达任务。针对运动目标，可加入多普勒一致性约束，使回波发生频移时仍能在目标时延处保留较高的响应功率。针对同址工作的多部雷达，可加入波形多样性约束，让一个训练好的模型生成多种易于区分的波形及其配套接收滤波器，减少逐组优化的开销。')+
      note('The left panel shows the normalized in-phase component of a 247-sample NoiseNet-S waveform. The right shows the paired filter’s response to a single simulated echo with no added receiver noise. Power is normalized to 0 dB at the target delay (Δτ = 0).',
        '左图为 247 点 NoiseNet-S 发射波形的归一化同相分量，右图为配套接收滤波器对单个仿真回波的聚焦结果。仿真未额外加入接收机噪声，目标时延处（Δτ = 0）的功率归一化为 0 dB。')+
      '<div class="resource-links">'+link(noiseRepo,'NoiseNet-CFLF on GitHub','NoiseNet-CFLF 代码库')+
      link(noiseRepo+'/tree/main/pretrained#generate-an-associated-waveform-and-receiver','Generate this pair','生成这组波形和接收模板')+'</div>');
    return;
  }
  const speckle=index===1;
  const before=speckle?t('Before','处理前'):t('28 May · Before','5 月 28 日 · 灾前');
  const after=speckle?t('After SNet-X','处理后'):t('9 Jun · Flood','6 月 9 日 · 洪灾期间');
  const pair=(key)=>{
    if(key==='cp')return ['cp-input.png','cp-result.png',t('Airborne CP-SAR · Circular RR','机载 CP-SAR · 圆极化 RR')];
    if(key==='ers')return ['ers-input.png','ers-result.png',t('Spaceborne ERS-1 · Linear VV','星载 ERS-1 · 线极化 VV')];
    return ['dnipro-before.webp','dnipro-during.webp',t('Lower Dnipro, Ukraine · Sentinel-1A VV · 2023','乌克兰第聂伯河下游 · Sentinel-1A VV · 2023 年')];
  };
  const choices=speckle?'<div class="channels" role="group" aria-label="'+t('Sensor and polarization','传感器与极化方式')+'">'+
    '<button data-channel="cp" aria-pressed="true">CP-SAR · RR</button><button data-channel="ers" aria-pressed="false">ERS-1 · VV</button></div>':'';
  const compare=choices+'<div class="illustration split '+(speckle?'despeckle':'event')+'" id="compare"><img alt=""><img alt=""><i></i></div>'+
    '<label class="slider">'+before+'<input type="range" min="0" max="100" value="50" aria-label="'+t('Move comparison divider','移动对比图分界线')+'">'+after+'</label>'+
    '<div id="pair-caption" aria-live="polite"></div>';
  if(speckle){
    modal(title,t('SAR Despeckling','SAR 去斑'),compare+
      '<div class="resource-links">'+link('https://doi.org/10.1109/IGARSS52108.2023.10282109','IGARSS 2023 paper','IGARSS 2023 论文')+
      link(snetRepo,'SNet-X on GitHub','SNet-X 代码库')+'</div>'+
      p('Speckle can obscure narrow features, but too much smoothing can blur their edges. SNet-X incorporates local texture filters into a neural network to adapt smoothing to the intensity patterns around each pixel. Drag the divider to compare the original and filtered images for circular and linear polarization.',
        '斑点噪声会掩盖细小地物，过度平滑又容易模糊其边缘。SNet-X 将局部纹理滤波融入神经网络，利用每个像素周围的强度变化来引导去斑。拖动分界线，可对比圆极化和线极化影像的处理前后效果。')+
      '<section class="related"><h3>'+t('Related studies','相关研究')+'</h3>'+
      link('https://doi.org/10.1109/APSAR52370.2021.9688432','APSAR 2021 · Simulating speckle on optical images','APSAR 2021 · 光学影像上的斑点纹理仿真')+
      p('Cai and Sumantyo simulated spatially correlated speckle on optical aerial images from the UC Merced Land Use dataset to test how well SD-Net preserved image structure during despeckling.',
        '这项研究在 UC Merced 数据集的航空光学影像上模拟具有空间相关性的斑点纹理，考察 SD-Net 去斑时保留地物结构的能力。')+
      link('https://doi.org/10.23919/comex.2024XBL0125','IEICE ComEX 2024 · Polarimetric speckle filtering','IEICE ComEX 2024 · 极化相干性去斑')+
      p('Muhammad Hamka Ibrahim and colleagues, including YuFan Cai, developed a filter for fully polarimetric SAR images. It selectively corrects pixels with low polarimetric coherence relative to their neighbors, reducing outliers in regions of low scattering entropy.',
        'YuFan Cai 与 Muhammad Hamka Ibrahim 等人合作研究了全极化 SAR 影像去斑。该方法选择性地校正与邻域极化相干性较低的像素，减少了低散射熵区域的异常点。')+'</section>');
  }else{
    modal('PCNet',t('SAR Change Detection','SAR 变化检测'),compare+
      '<div class="resource-links">'+link(pcnetPreprint,'Preprint with supplement','预印本及补充材料')+
        link(pcnetRepository,'PCNet on GitHub','PCNet 代码库')+'</div>'+
      p('PCNet maps newly flooded areas by comparing radar intensities and their distributions at each pixel. When a prediction is uncertain, it uses nearby observations and historical water occurrence to refine the flood boundary.',
        'PCNet 逐像素比较两期雷达回波强度及其分布，识别新增淹没区域。对于置信度较低的像素，模型结合邻域观测和历史地表水出现频率修正洪水边界。')+
      '<p class="note">'+t('The slider shows two Sentinel-1A observations of the Dnipro River on the same scale (−25 to −1 dB). For PCNet predictions before and after correction, see Fig. 2 and Fig. S1, respectively.',
        '滑块展示第聂伯河两期 Sentinel-1A 观测影像，显示范围均为 −25 至 −1 dB。预印本图 2 展示纠错前的预测，补充材料图 S1 展示完整模型的区域制图结果。')+
      ' <span lang="en">Adapted from <a href="https://github.com/aliecen/UrbanSARFloods_Dataset">UrbanSARFloods</a> by Zhao, Xiong &amp; Zhu (2024), <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Contains modified Copernicus Sentinel data 2023.</span></p>');
  }
  const setPair=key=>{
    const [a,b,description]=pair(key);
    const [first,last]=all('#compare img');
    first.src='assets/'+a;last.src='assets/'+b;
    first.alt=description+' — '+before;last.alt=description+' — '+after;
    one('#pair-caption').textContent=description;
    all('[data-channel]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.channel===key)));
  };
  setPair(speckle?'cp':'flood');
  all('[data-channel]').forEach(btn=>btn.onclick=()=>setPair(btn.dataset.channel));
  const slider=one('.slider input'),view=one('#compare');
  const setPosition=()=>{
    const pct=slider.value+'%';
    one('#compare img+img').style.clipPath='inset(0 0 0 '+pct+')';
    one('#compare i').style.left=pct;
  };
  slider.oninput=setPosition;
  setPosition();
  const move=e=>{
    const box=view.getBoundingClientRect();
    slider.value=Math.round(100*(e.clientX-box.left)/box.width);
    setPosition();
  };
  view.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    view.setPointerCapture(e.pointerId);
    move(e);
  };
  view.onpointermove=e=>{if(view.hasPointerCapture(e.pointerId))move(e)};
  view.ondragstart=()=>false;
}
all('[data-topic]').forEach(btn=>btn.onclick=()=>topic(+btn.dataset.topic));
const venueLabel=item=>item.publisher?item.publisher+' · '+item.venue:item.venue;
const paperType=item=>item.preprint?'misc':item.journal?'article':item.report?'techreport':'inproceedings';
const typeLabels={
  misc:['Preprint','预印本'],
  article:['Journal','期刊论文'],
  techreport:['Technical Report','技术报告'],
  inproceedings:['Conference','会议论文']
};
function bibtex(item){
  const fields={author:item.authors.join(' and '),title:'{'+item.title.replace('𝒢','$\\mathcal{G}$')+'}'};
  const type=paperType(item);
  if(item.preprint)fields.note='Author preprint';
  else if(item.journal){
    fields.journal=item.journal;
    if(item.volume)fields.volume=item.volume;
    if(item.number)fields.number=item.number;
    if(item.articleId)fields.note='Article ID '+item.articleId;
    if(item.accepted)fields.note='Accepted for publication';
  }
  else if(item.report)Object.assign(fields,{institution:'IEICE',number:item.report,type:'Technical Report'});
  else fields.booktitle=item.book;
  if(item.publisher)fields.publisher=item.publisher;
  fields.year=item.year;
  if(item.pages)fields.pages=item.pages;
  if(item.doi)fields.doi=item.doi;
  else fields.url=new URL(item.url,'https://yufan-cai.github.io/').href;
  return '@'+type+'{'+item.key+',\n'+
    Object.entries(fields).map(([k,v])=>'  '+k+' = {'+v+'}').join(',\n')+'\n}';
}
function cite(item){
  modal(venueLabel(item)+' '+item.year,t('Cite this work','引用这项工作'),
   '<pre tabindex="0"></pre><div class="actions"><button class="btn primary" id="copy">'+t('Copy BibTeX','复制 BibTeX')+'</button><a class="btn" download="'+item.key+'.bib" id="save">'+t('Save .bib','保存 .bib')+'</a><span id="copy-status" role="status"></span></div>');
  const pre=one('pre'),data=bibtex(item);
  pre.textContent=data;
  one('#save').href='data:application/x-bibtex;charset=utf-8,'+encodeURIComponent(data+'\n');
  one('#copy').onclick=async()=>{
    let ok=false;
    try{await navigator.clipboard.writeText(data);ok=true}
    catch{
      const range=document.createRange();range.selectNodeContents(pre);
      const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
      try{ok=document.execCommand('copy')}catch{}
    }
    one('#copy-status').textContent=ok?t('Copied','已复制'):t('Press Ctrl/Cmd + C','请按 Ctrl/Cmd + C');
  };
}
function showPapers(){
  one('#papers').innerHTML=papers.map((item,i)=>{
    // Keep an assigned DOI in BibTeX while the publisher's landing page is pending.
    const url=item.url||(item.doi&&!item.accepted?'https://doi.org/'+item.doi:'');
    const label=item.preprint?'PDF':item.doi?'DOI':item.report?t('Report','报告'):t('Program','会议日程');
    const title=url?'<a href="'+url+'">'+item.title+'</a>':item.title;
    const paperLink=url?'<a href="'+url+'">'+label+icon('out')+'</a>':'';
    const codeLink=item.code?'<a href="'+item.code+'" aria-label="GitHub · '+item.code.split('/').pop()+'">'+icon('github')+'GitHub</a>':'';
    const names=item.authors.map(name=>/^Yu-?Fan Cai$/.test(name)?'<b>'+name+'</b>':name).join(', ');
    let detail='';
    if(item.accepted)detail=t('Accepted for publication','已录用');
    else if(item.articleId)detail='<cite lang="en">'+item.journal+'</cite>, '+t('Article ','文章编号 ')+item.articleId;
    else if(item.journal)detail='<cite lang="en">'+item.journal+'</cite> '+item.volume+'('+item.number+'), '+item.pages.replace('--','–');
    const journal=detail?'<p class="authors">'+detail+'</p>':'';
    const type=t(...typeLabels[paperType(item)]);
    return '<article class="paper"><div class="venue"><strong>'+venueLabel(item)+'</strong><time>'+item.year+'</time><span>'+type+'</span></div>'+
      '<div><h3 lang="en">'+title+'</h3><p class="authors">'+names+'</p>'+journal+'</div>'+
      '<div class="pub-links">'+paperLink+codeLink+
      '<button data-cite="'+i+'" aria-haspopup="dialog" aria-label="'+t('Cite ','引用 ')+item.title+'">'+icon('quote')+t('Cite','引用')+'</button></div></article>';
  }).join('');
  all('[data-cite]').forEach(btn=>btn.onclick=()=>cite(papers[+btn.dataset.cite]));
}
function render(){
  document.documentElement.lang=cn?'zh-CN':'en';
  if(one('#mail-status'))one('#mail-status').textContent='';
  document.title=t('YuFan Cai · AI, Imaging and Radar','YuFan Cai · 人工智能、成像与雷达');
  all('[data-cn]').forEach(el=>{
    if(!('en' in el.dataset))el.dataset.en=el.textContent;
    el.textContent=cn?el.dataset.cn:el.dataset.en;
  });
  all('[data-cn-aria]').forEach(el=>{
    if(!('enAria' in el.dataset))el.dataset.enAria=el.getAttribute('aria-label');
    el.setAttribute('aria-label',cn?el.dataset.cnAria:el.dataset.enAria);
  });
  one('#lang span').lang=cn?'en':'zh-CN';
  showScene(0);showPapers();markCurrent();
}
one('#lang').onclick=()=>{cn=!cn;try{localStorage.setItem('yc-language',cn?'zh':'en')}catch{}render()};
try{cn=localStorage.getItem('yc-language')==='zh'}catch{}
render();
