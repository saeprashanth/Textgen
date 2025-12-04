(function(){
  const notice = document.getElementById('notice');
  const buttons = document.querySelectorAll('.controls .btn[data-msg]');
  const clearBtn = document.getElementById('clearBtn');
  const copyBtn = document.getElementById('copyBtn');

  function showMessage(msg){
    notice.textContent = msg;
    notice.classList.remove('show');
    // Force reflow/restart animation
    void notice.offsetWidth; 
    notice.classList.add('show');
  }
  function clearMessage(){ 
    notice.classList.remove('show'); 
    notice.textContent = ""; 
  }

  // Handle message buttons
  buttons.forEach(btn=>{
    btn.addEventListener('click',()=>showMessage(btn.dataset.msg));
  });

  // Handle clear button
  clearBtn.addEventListener('click', clearMessage);

  // Copy to clipboard
  copyBtn.addEventListener('click', ()=>{
    const text = notice.textContent.trim();
    if(!text){ return; }
    navigator.clipboard.writeText(text).then(()=>{
      copyBtn.textContent = "Copied!";
      setTimeout(()=> copyBtn.textContent = "Copy Text", 1200);
    });
  });

  // keyboard Ctrl+N → "No evidence found" shortcut
  window.addEventListener('keydown', function(e){
    // Check for Ctrl/Cmd + N
    const isCtrlOrMeta = e.ctrlKey || e.metaKey;
    const isN = (e.key && (e.key.toLowerCase() === 'n')) || e.keyCode === 78;

    if(isCtrlOrMeta && isN){
      try{ e.preventDefault(); }catch(err){}
      showMessage("No evidence found");
    }
  }, true);
})();