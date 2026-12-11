<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<link rel="icon" href="data:,">
<title>MP DMS &mdash; Document Management</title>
<link rel="icon" href="assets/mp-logo.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<script>try{ if(localStorage.getItem("dmsTheme")==="dark") document.documentElement.setAttribute("data-theme","dark"); }catch(e){}</script>

<!-- Firebase (compat SDK — simplest for a single-file, no-build app) -->
<script src="https://www.gstatic.com/firebasejs/10.13.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.13.0/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.13.0/firebase-storage-compat.js"></script>

<style>
  :root{
    --navy:#1B3A6B;
    --navy-dark:#0F2546;
    --navy-soft:#2B4E85;
    --teal:#14746F;
    --teal-soft:#E4EFEE;
    --gold:#B85A10;
    --gold-bright:#F37021;
    --gold-soft:#FEEFE3;
    --red:#9C2B2B;
    --red-soft:#F7E7E7;
    --bg:#F3F4F7;
    --card:#FFFFFF;
    --border:#E3E6EC;
    --text:#1E2330;
    --text-muted:#6B7280;
    --radius:10px;
    --shadow:0 1px 2px rgba(20,26,41,.06), 0 8px 24px -12px rgba(20,26,41,.18);
    --mono:'IBM Plex Mono', ui-monospace, monospace;
    --display:'Space Grotesk', 'Inter', sans-serif;
    --body:'Inter', sans-serif;
  }
  *{box-sizing:border-box;}
  html,body{margin:0;padding:0;}
  body{
    font-family:var(--body);
    background:var(--bg);
    color:var(--text);
    -webkit-font-smoothing:antialiased;
  }
  h1,h2,h3,h4{font-family:var(--display); margin:0; color:var(--navy); letter-spacing:-0.01em;}
  button{font-family:var(--body); cursor:pointer;}
  input,select,textarea{font-family:var(--body);}
  :focus-visible{outline:2px solid var(--gold-bright); outline-offset:2px;}

  .hidden{display:none !important;}

  /* ---------- Login ---------- */
  #loginScreen{ min-height:100vh; display:flex; background:#fff; }
  /* left: campaign creative on its own background colour, anchored to the bottom */
  .login-hero{
    flex:1; min-width:0; position:relative; overflow:hidden; background:#E6EAED;
    display:flex; align-items:flex-end; justify-content:center;
  }
  .login-hero img{ height:100%; width:auto; max-width:100%; object-fit:contain; object-position:center bottom; display:block; }
  /* right: sign-in panel */
  .login-side{
    width:470px; flex:none; display:flex; flex-direction:column; justify-content:center;
    padding:40px 48px 28px; background:#fff; box-shadow:-18px 0 40px -24px rgba(27,58,107,.35); position:relative; z-index:1;
  }
  .login-side::before{ content:''; position:absolute; left:0; right:0; top:0; height:6px; background:linear-gradient(90deg, var(--navy) 0 60%, var(--gold-bright) 60% 100%); }
  .login-logo{ width:150px; height:auto; display:block; margin:0 auto 18px; }
  .login-title{ text-align:center; font-family:var(--display); font-size:21px; color:var(--navy); margin:0; }
  .login-sub{ text-align:center; font-size:13px; color:var(--text-muted); margin:6px 0 26px; }
  .login-side .field label{ font-weight:600; }
  .login-side .field input{ padding:12px 13px; font-size:14px; border-radius:9px; }
  .login-side .field input:focus{ border-color:var(--gold-bright); box-shadow:0 0 0 3px rgba(243,112,33,.15); outline:none; }
  .pw-wrap{ position:relative; }
  .pw-wrap input{ padding-right:64px !important; }
  .pw-toggle{ position:absolute; right:8px; top:50%; transform:translateY(-50%); background:none; border:none; color:var(--navy-soft); font-size:12px; font-weight:700; cursor:pointer; padding:6px; }
  .login-btn{ width:100%; padding:13px; font-size:15px; font-weight:700; border-radius:9px; background:var(--gold-bright); color:#fff; border:none; cursor:pointer; margin-top:4px; transition:filter .15s; }
  .login-btn:hover{ filter:brightness(1.06); }
  .login-btn:disabled{ opacity:.7; cursor:default; }
  .login-row{ display:flex; justify-content:flex-end; margin:-4px 0 16px; }
  .login-link{ background:none; border:none; color:var(--navy-soft); font-size:12.5px; font-weight:600; cursor:pointer; padding:0; }
  .login-link:hover{ color:var(--gold-bright); text-decoration:underline; }
  .auth-info{ background:var(--teal-soft); color:var(--teal); font-size:12.5px; padding:9px 11px; border-radius:7px; margin-bottom:14px; display:none; }
  .login-help{ margin-top:18px; font-size:11.5px; color:var(--text-muted); line-height:1.5; text-align:center; }
  .login-foot{ margin-top:auto; padding-top:26px; text-align:center; font-size:11px; color:var(--text-muted); letter-spacing:.02em; }
  .login-foot b{ color:var(--navy); letter-spacing:.14em; } .login-foot b span{ color:var(--gold-bright); }
  @media (max-width: 900px){
    #loginScreen{ flex-direction:column; }
    .login-hero{ flex:none; height:52vh; min-height:320px; }
    .login-hero img{ width:100%; height:100%; max-width:none; object-fit:cover; object-position:center top; }
    .login-side{ width:100%; padding:30px 22px 22px; box-shadow:none; }
    .login-side::before{ display:none; }
    .login-logo{ width:120px; }
  }
  .auth-card{
    width:100%; max-width:420px; background:var(--card); border-radius:16px;
    padding:36px 32px; box-shadow:0 24px 60px -20px rgba(0,0,0,.5);
  }
  .auth-brand{display:flex; align-items:center; gap:10px; margin-bottom:22px;}
  .auth-mark{
    width:38px; height:38px; border-radius:8px; background:var(--navy);
    display:flex; align-items:center; justify-content:center; color:var(--gold-bright);
    font-family:var(--display); font-weight:700; font-size:15px; flex:none;
    border:1px solid var(--navy-soft);
  }
  .auth-brand-text{line-height:1.2;}
  .auth-brand-text b{font-family:var(--display); font-size:16px; color:var(--navy);}
  .auth-brand-text span{display:block; font-size:11.5px; color:var(--text-muted); letter-spacing:.03em;}
  .auth-tabs{display:flex; gap:4px; background:var(--bg); padding:4px; border-radius:9px; margin-bottom:22px;}
  .auth-tab{flex:1; text-align:center; padding:9px 0; border:none; background:transparent; border-radius:6px; font-size:13.5px; font-weight:600; color:var(--text-muted);}
  .auth-tab.active{background:var(--card); color:var(--navy); box-shadow:var(--shadow);}
  .field{margin-bottom:14px;}
  .field label{display:block; font-size:12.5px; font-weight:600; color:var(--text-muted); margin-bottom:5px;}
  .field input, .field select, .field textarea{
    width:100%; padding:10px 12px; border:1px solid var(--border); border-radius:8px;
    font-size:14px; background:#fff; color:var(--text);
  }
  .field input:focus, .field select:focus, .field textarea:focus{border-color:var(--teal);}
  .btn{
    border:none; border-radius:8px; padding:11px 18px; font-size:14px; font-weight:600;
    display:inline-flex; align-items:center; justify-content:center; gap:7px; white-space:nowrap;
    transition:filter .12s ease, transform .05s ease;
  }
  .btn:active{transform:translateY(1px);}
  .btn-primary{background:var(--navy); color:#fff; width:100%;}
  .btn-primary:hover{filter:brightness(1.15);}
  .btn-teal{background:var(--teal); color:#fff;}
  .btn-teal:hover{filter:brightness(1.1);}
  .btn-red{background:var(--red); color:#fff;}
  .btn-red:hover{filter:brightness(1.1);}
  .btn-ghost{background:transparent; color:var(--navy); border:1px solid var(--border);}
  .btn-ghost:hover{background:var(--bg);}
  .btn-gold{background:var(--gold-bright); color:#fff;}
  .btn:disabled{opacity:.55; cursor:not-allowed;}
  .auth-error{background:var(--red-soft); color:var(--red); font-size:12.5px; padding:9px 11px; border-radius:7px; margin-bottom:14px; display:none;}
  .auth-hint{margin-top:16px; font-size:11.5px; color:var(--text-muted); line-height:1.5;}

  /* ---------- App shell ---------- */
  #appShell{display:none; min-height:100vh;}
  #appShell.active{display:flex;}
  .topbar{
    position:fixed; top:0; left:0; right:0; height:58px; background:var(--navy); z-index:40;
    display:flex; align-items:center; justify-content:space-between; padding:0 18px 0 16px;
    border-bottom:1px solid var(--navy-soft);
  }
  .topbar-left{display:flex; align-items:center; gap:10px;}
  .topbar-right{display:flex; align-items:center; gap:14px;}
  .top-title{color:#fff; font-family:var(--display); font-weight:600; font-size:15px;}
  .top-title small{display:block; font-size:10px; font-weight:500; color:#9AA7C2; letter-spacing:.05em; font-family:var(--body);}
  .icon-btn{
    width:34px; height:34px; border-radius:8px; border:none; background:var(--navy-soft); color:#EAF0FF;
    display:flex; align-items:center; justify-content:center; position:relative; font-size:16px;
  }
  .icon-btn:hover{background:#3a4a6b;}
  .notif-dot{
    position:absolute; top:-3px; right:-3px; min-width:16px; height:16px; padding:0 4px; border-radius:8px;
    background:var(--gold-bright); color:#fff; font-size:9.5px; font-weight:700; display:flex; align-items:center; justify-content:center;
  }
  .user-chip{display:flex; align-items:center; gap:9px; padding:5px 10px 5px 5px; background:var(--navy-soft); border-radius:20px;}
  .user-avatar{
    width:26px; height:26px; border-radius:50%; background:var(--gold-bright); color:#fff;
    font-weight:700; font-size:11.5px; display:flex; align-items:center; justify-content:center; flex:none;
  }
  .user-meta{line-height:1.15;}
  .user-meta b{display:block; font-size:12px; color:#fff; font-weight:600;}
  .user-meta span{font-size:10px; color:#AEB9D1;}

  .sidebar{
    position:fixed; top:58px; bottom:0; left:0; width:212px; background:#fff; border-right:1px solid var(--border);
    padding:16px 12px; overflow-y:auto; z-index:30;
  }
  .nav-group-label{font-size:10.5px; text-transform:uppercase; letter-spacing:.07em; color:var(--text-muted); font-weight:700; margin:14px 8px 8px;}
  .nav-item{
    display:flex; align-items:center; gap:10px; width:100%; text-align:left; padding:9px 10px; border-radius:8px;
    border:none; background:transparent; color:#3E4657; font-size:13.5px; font-weight:600; margin-bottom:2px;
  }
  .nav-item .ic{width:18px; text-align:center; font-size:14px;}
  .nav-item:hover{background:var(--bg);}
  .nav-item.active{background:var(--teal-soft); color:var(--teal);}
  .nav-badge{margin-left:auto; background:var(--gold-bright); color:#fff; font-size:10px; font-weight:700; padding:1px 7px; border-radius:9px;}

  .main{margin-left:212px; margin-top:58px; padding:26px 30px 60px; width:calc(100% - 212px); min-height:calc(100vh - 58px);}
  .view{display:none;}
  .view.active{display:block;}
  .view-head{display:flex; align-items:baseline; justify-content:space-between; margin-bottom:4px; flex-wrap:wrap; gap:10px;}
  .view-head h2{font-size:21px;}
  .picker-bar{display:flex; align-items:center; gap:14px; flex-wrap:wrap; margin:12px 0 16px; padding:14px 18px;}
  .picker-bar label{font-size:13px; font-weight:600; color:var(--text); min-width:120px;}
  .picker-bar select{width:340px; max-width:100%; padding:8px 10px; border:1px solid var(--border); border-radius:7px; font-size:13px; background:#fff;}
  .subview-empty{font-size:13px; color:var(--text-muted); padding:30px 4px;}
  .view .view > .view-head h2{font-size:17px;}
  .view-sub{color:var(--text-muted); font-size:13px; margin:4px 0 22px;}

  .stat-row{display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:24px;}
  .stat-card{background:var(--card); border:1px solid var(--border); border-radius:var(--radius); padding:15px 16px; box-shadow:var(--shadow);}
  .stat-card.clickable{cursor:pointer; transition:transform .08s ease, box-shadow .08s ease;}
  .stat-card.clickable:hover{transform:translateY(-1px); box-shadow:0 4px 14px -6px rgba(20,26,41,.25);}
  .stat-card.stat-active{border-color:var(--red); background:var(--red-soft);}
  .stat-card .num{font-family:var(--display); font-size:24px; font-weight:700; color:var(--navy);}
  .stat-card .lbl{font-size:12px; color:var(--text-muted); margin-top:2px;}
  .stat-card.accent-gold .num{color:var(--gold);}
  .stat-card.accent-teal .num{color:var(--teal);}
  .stat-card.accent-red .num{color:var(--red);}

  .master-card{background:var(--card); border:1px solid var(--border); border-radius:var(--radius); box-shadow:var(--shadow); padding:16px; display:flex; flex-direction:column;}
  .master-card h4{font-size:14px; margin-bottom:10px;}
  .master-add-row{display:flex; gap:6px; margin-bottom:12px;}
  .master-add-row input{flex:1; padding:8px 10px; border:1px solid var(--border); border-radius:7px; font-size:13px;}
  .master-list{display:flex; flex-direction:column; gap:6px; max-height:260px; overflow-y:auto;}
  .master-item{display:flex; align-items:center; justify-content:space-between; background:var(--bg); padding:7px 10px; border-radius:7px; font-size:13px;}
  .master-item button{border:none; background:transparent; color:var(--red); font-size:15px; line-height:1; padding:2px 4px; border-radius:5px;}
  .master-item button:hover{background:var(--red-soft);}
  .master-empty{font-size:12.5px; color:var(--text-muted); text-align:center; padding:14px 4px;}
  .dual-listbox{display:flex; align-items:stretch; gap:10px;}
  .dual-listbox-col{flex:1; display:flex; flex-direction:column; min-width:0;}
  .dual-listbox-col label{font-size:11px; text-transform:uppercase; letter-spacing:.04em; color:var(--text-muted); font-weight:700; margin-bottom:5px;}
  .dual-listbox select{flex:1; min-height:150px; border:1px solid var(--border); border-radius:7px; padding:6px; font-size:13px; font-family:var(--body);}
  .dual-listbox select option{padding:4px 6px; border-radius:4px;}
  .dual-listbox-buttons{display:flex; flex-direction:column; justify-content:center; gap:8px;}
  .dual-listbox-buttons button{width:36px; height:32px; border:1px solid var(--border); background:var(--card); border-radius:7px; font-weight:700; cursor:pointer; color:var(--navy);}
  .dual-listbox-buttons button:hover{background:var(--bg);}
  .master-row-actions{display:flex; gap:2px; flex:none;}
  .icon-btn-sm{width:24px; height:24px; border:none; background:transparent; border-radius:5px; font-size:12px; color:var(--text-muted); cursor:pointer;}
  .icon-btn-sm:hover{background:var(--border); color:var(--navy);}
  .icon-btn-sm:disabled{opacity:.3; cursor:not-allowed;}
  .icon-btn-sm:disabled:hover{background:transparent;}
  .master-inuse-tag{font-size:9px; background:var(--gold-soft); color:var(--gold); padding:1px 7px; border-radius:8px; font-weight:700; margin-left:6px; letter-spacing:.03em;}
  .master-builtin-tag{font-size:9px; background:var(--teal-soft); color:var(--teal); padding:1px 7px; border-radius:8px; font-weight:700; letter-spacing:.03em;}
  .master-item-editing{gap:6px;}
  .master-item-editing input{flex:1; padding:6px 9px; border:1px solid var(--teal); border-radius:6px; font-size:13px;}
  .workflow-stage-block{margin-bottom:18px; padding-bottom:16px; border-bottom:1px solid var(--border);}
  .workflow-stage-block:last-of-type{border-bottom:none; margin-bottom:8px;}
  .workflow-stage-block h4{font-size:13.5px; margin-bottom:9px; color:var(--navy);}
  .workflow-add-block h4{font-size:11.5px; color:var(--text-muted); margin-bottom:9px; text-transform:uppercase; letter-spacing:.06em; font-weight:700;}
  .workflow-add-row{display:flex; gap:8px; flex-wrap:wrap;}
  .workflow-add-row input, .workflow-add-row select{padding:9px 11px; border:1px solid var(--border); border-radius:7px; font-size:13px;}
  .workflow-add-row input{flex:1; min-width:200px;}
  .status-edit-row{display:flex; align-items:center; gap:12px; padding:11px 0; border-bottom:1px solid var(--border);}
  .status-edit-row:last-child{border-bottom:none;}
  .status-key{font-family:var(--mono); font-size:10.5px; color:var(--text-muted); width:150px; flex:none;}
  .status-edit-row input{flex:1; padding:9px 11px; border:1px solid var(--border); border-radius:7px; font-size:13px; max-width:320px;}
  .master-item-wrap{margin-bottom:6px;}
  .master-chevron{font-size:9px; color:var(--text-muted); width:10px; display:inline-block;}
  .master-subcount{background:var(--border); color:var(--text-muted); font-size:10px; font-weight:700; padding:1px 6px; border-radius:8px;}
  .master-sublist{margin:4px 0 2px 22px; padding-left:10px; border-left:2px solid var(--border); display:flex; flex-direction:column; gap:5px;}
  .master-subitem{background:#fff; border:1px solid var(--border); font-size:12px;}
  .master-sub-add-row input{padding:6px 9px; font-size:12px;}
  .master-sub-add-row button{padding:6px 10px; font-size:12px;}

  .card{background:var(--card); border:1px solid var(--border); border-radius:var(--radius); box-shadow:var(--shadow);}
  .panel{padding:22px;}
  .doc-filter-row{display:flex; gap:16px; flex-wrap:wrap; align-items:flex-end;}
  .doc-filter-row .field{min-width:180px;}

  /* ---------- Upload form ---------- */
  .upload-grid{display:grid; grid-template-columns:1fr 1fr; gap:16px 18px; max-width:760px;}
  .upload-grid .full{grid-column:1 / -1;}
  .dropzone{
    display:block;
    grid-column:1/-1; border:1.5px dashed var(--border); border-radius:10px; padding:26px; text-align:center;
    background:#FAFBFC; color:var(--text-muted); font-size:13.5px; cursor:pointer;
  }
  .dropzone.drag{border-color:var(--teal); background:var(--teal-soft); color:var(--teal);}
  .dropzone strong{color:var(--navy);}
  .filepill{display:inline-flex; align-items:center; gap:8px; background:var(--teal-soft); color:var(--teal); padding:6px 12px; border-radius:20px; font-size:12.5px; font-weight:600; margin-top:10px; font-family:var(--mono);}
  .progress-wrap{grid-column:1/-1; height:8px; background:var(--border); border-radius:6px; overflow:hidden; display:none;}
  .progress-bar{height:100%; width:0%; background:var(--teal); transition:width .15s ease;}

  /* ---------- Queue cards ---------- */
  .queue-list{display:flex; flex-direction:column; gap:12px;}
  .queue-card{background:var(--card); border:1px solid var(--border); border-radius:var(--radius); box-shadow:var(--shadow); padding:16px 18px; display:flex; align-items:center; gap:16px;}
  .queue-card.overdue{border-left:3px solid var(--red);}
  .queue-main{flex:1; min-width:0;}
  .queue-title-row{display:flex; align-items:center; gap:10px; flex-wrap:wrap;}
  .queue-title-row h4{font-size:14.5px; color:var(--navy);}
  .drawing-code{font-family:var(--mono); font-size:11.5px; background:var(--bg); color:var(--navy-soft); padding:2px 7px; border-radius:5px; font-weight:600;}
  .queue-meta{font-size:12px; color:var(--text-muted); margin-top:4px;}
  .queue-meta b{color:var(--text);}
  .overdue-tag{color:var(--red); font-weight:700;}
  .step-chip-row{display:flex; gap:6px; margin-top:9px; flex-wrap:wrap;}
  .queue-actions{display:flex; gap:8px; flex:none;}

  .step-chip{
    font-size:10.5px; font-weight:700; padding:3px 9px; border-radius:20px; letter-spacing:.02em;
    display:inline-flex; align-items:center; gap:4px;
  }
  .step-chip.pending{background:#EEF0F4; color:#7A8394;}
  .step-chip.active-pending{background:var(--gold-soft); color:var(--gold);}
  .step-chip.approved{background:var(--teal-soft); color:var(--teal);}
  .step-chip.rejected{background:var(--red-soft); color:var(--red);}

  .empty-state{padding:50px 20px; text-align:center; color:var(--text-muted);}
  .empty-state .ic{font-size:34px; margin-bottom:10px;}
  .empty-state b{color:var(--navy); display:block; margin-bottom:4px; font-family:var(--display); font-size:15px;}

  /* ---------- Documents table ---------- */
  table{width:100%; border-collapse:collapse;}
  thead th{
    text-align:left; font-size:10.5px; text-transform:uppercase; letter-spacing:.06em; color:var(--text-muted);
    padding:11px 14px; border-bottom:1px solid var(--border); background:#FAFBFC;
  }
  tbody td{padding:12px 14px; border-bottom:1px solid var(--border); font-size:13px; vertical-align:middle;}
  tbody tr{cursor:pointer;}
  tbody tr:hover{background:#FAFBFC;}
  .badge{display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:700; padding:4px 10px; border-radius:20px;}
  .badge .dot{width:6px; height:6px; border-radius:50%;}
  .badge.st-pending_review{background:var(--teal-soft); color:var(--teal);}
  .badge.st-pending_review .dot{background:var(--teal);}
  .badge.st-pending_approval{background:var(--gold-soft); color:var(--gold);}
  .badge.st-pending_approval .dot{background:var(--gold-bright);}
  .badge.st-approved{background:#E7F0E8; color:#2F6B3A;}
  .badge.st-approved .dot{background:#3F8A4C;}
  .badge.st-published{background:var(--navy); color:#fff;}
  .badge.st-published .dot{background:var(--gold-bright);}
  .badge.st-rejected{background:var(--red-soft); color:var(--red);}
  .badge.st-rejected .dot{background:var(--red);}

  /* ---------- Modal ---------- */
  .modal-overlay{
    position:fixed; inset:0; background:rgba(15,20,32,.55); display:none; align-items:flex-start; justify-content:center;
    z-index:100; padding:40px 20px; overflow-y:auto;
  }
  .modal-overlay.active{display:flex;}
  .modal{background:#fff; border-radius:14px; width:100%; max-width:560px; box-shadow:0 30px 70px -20px rgba(0,0,0,.4); animation:pop .16s ease;}
  .modal.wide{max-width:760px;}
  .cfg-tabs-card{padding:0; margin-bottom:16px; overflow:hidden;}
  .cfg-tabs{display:flex; border-bottom:1px solid var(--border); background:var(--bg);}
  .cfg-tab{border:0; background:none; padding:13px 22px; font-weight:700; font-size:14px; color:var(--text-muted); cursor:pointer; border-bottom:3px solid transparent; margin-bottom:-1px; width:auto;}
  .cfg-tab:hover{color:var(--navy, #1F3A68);}
  .cfg-tab.active{color:var(--navy, #1F3A68); border-bottom-color:var(--gold-bright, #E8892B); background:#fff;}
  .cfg-pills{display:flex; flex-wrap:wrap; gap:8px; padding:14px 18px;}
  .cfg-pill{border:1px solid var(--border); background:#fff; border-radius:20px; padding:7px 16px; font-size:13px; font-weight:600; color:var(--text); cursor:pointer; width:auto;}
  .cfg-pill:hover{border-color:var(--gold-bright, #E8892B); color:var(--gold, #B85A10);}
  .cfg-pill.active{background:var(--navy, #1F3A68); border-color:var(--navy, #1F3A68); color:#fff;}
  .multi-up-table{width:100%; border-collapse:collapse; font-size:12.5px;} .multi-up-table th{position:sticky; top:0; background:var(--bg); text-align:left; padding:6px 8px; font-size:11px; text-transform:uppercase; color:var(--text-muted);} .multi-up-table td{padding:4px 8px; border-top:1px solid var(--border); vertical-align:middle;} .multi-up-table input{padding:5px 8px; font-size:12.5px; margin:0;}
  .im-check{display:flex; gap:8px; align-items:center; font-size:13px; margin-top:8px; cursor:pointer;}
  .im-check input{width:auto; margin:0;}
  .im-st{font-size:12.5px;} .im-st.ok{color:var(--teal, #12806A); font-weight:600;} .im-st.err{color:var(--red);} .im-st.skip{color:var(--text-muted);} .im-st.run{color:var(--gold, #B85A10); font-weight:600;}
  .modal.nudge{animation:nudge .28s ease;}
  @keyframes nudge{0%,100%{transform:scale(1);}40%{transform:scale(1.015);}70%{transform:scale(.995);}}
  @keyframes pop{from{opacity:0; transform:translateY(8px) scale(.98);} to{opacity:1; transform:translateY(0) scale(1);}}
  .modal-head{display:flex; align-items:center; justify-content:space-between; padding:18px 22px; border-bottom:1px solid var(--border);}
  .modal-head h3{font-size:16px;}
  .modal-close{border:none; background:transparent; font-size:18px; color:var(--text-muted); width:30px; height:30px; border-radius:7px;}
  .modal-close:hover{background:var(--bg);}
  .modal-body{padding:22px; max-height:70vh; overflow-y:auto;}
  .modal-foot{padding:16px 22px; border-top:1px solid var(--border); display:flex; justify-content:flex-end; gap:10px;}

  /* ---------- Detail modal: timeline & meta ---------- */
  .detail-meta-grid{display:grid; grid-template-columns:1fr 1fr; gap:10px 20px; margin-bottom:18px; font-size:13px;}
  .detail-meta-grid div span{display:block; font-size:10.5px; color:var(--text-muted); text-transform:uppercase; letter-spacing:.05em; margin-bottom:2px;}
  .stage-track{display:flex; align-items:flex-start; gap:0; margin:20px 0 22px;}
  .stage-node{flex:1; text-align:center; position:relative;}
  .stage-node .circle{
    width:30px; height:30px; border-radius:50%; margin:0 auto 6px; display:flex; align-items:center; justify-content:center;
    font-size:13px; font-weight:700; border:2px solid var(--border); background:#fff; color:var(--text-muted); position:relative; z-index:2;
  }
  .stage-node.done .circle{background:var(--teal); border-color:var(--teal); color:#fff;}
  .stage-node.active .circle{background:var(--gold-soft); border-color:var(--gold-bright); color:var(--gold);}
  .stage-node.rejected .circle{background:var(--red); border-color:var(--red); color:#fff;}
  .stage-node .line{position:absolute; top:15px; left:-50%; width:100%; height:2px; background:var(--border); z-index:1;}
  .stage-node:first-child .line{display:none;}
  .stage-node.done .line, .stage-node.active .line{background:var(--teal);}
  .stage-node .lbl{font-size:10.5px; font-weight:600; color:var(--text-muted); line-height:1.3; padding:0 4px;}
  .stage-node.done .lbl, .stage-node.active .lbl{color:var(--navy);}

  .stamp{
    display:inline-flex; flex-direction:column; align-items:center; justify-content:center; gap:2px;
    border:2.5px solid currentColor; border-radius:8px; padding:6px 14px; transform:rotate(-6deg);
    font-family:var(--display); text-transform:uppercase; letter-spacing:.08em; font-size:11px; font-weight:700;
    opacity:.9;
  }
  .stamp.stamp-teal{color:var(--teal);}
  .stamp.stamp-red{color:var(--red);}
  .stamp.stamp-navy{color:var(--navy);}
  .stamp small{font-family:var(--mono); font-size:8.5px; letter-spacing:.02em; font-weight:600; text-transform:none;}

  .step-row{display:flex; align-items:flex-start; gap:12px; padding:12px 0; border-bottom:1px solid var(--border);}
  .step-row:last-child{border-bottom:none;}
  .step-status-ic{
    width:26px; height:26px; border-radius:50%; flex:none; display:flex; align-items:center; justify-content:center;
    font-size:12px; font-weight:700; margin-top:2px;
  }
  .step-row.pending .step-status-ic{background:#EEF0F4; color:#9098A8;}
  .step-row.active .step-status-ic{background:var(--gold-soft); color:var(--gold);}
  .step-row.approved .step-status-ic{background:var(--teal-soft); color:var(--teal);}
  .step-row.rejected .step-status-ic{background:var(--red-soft); color:var(--red);}
  .step-row-body{flex:1;}
  .step-row-body .t{font-size:13.5px; font-weight:600; color:var(--navy);}
  .step-row-body .m{font-size:12px; color:var(--text-muted); margin-top:2px;}
  .step-row-body .remarks{font-size:12.5px; color:var(--text); background:var(--bg); padding:7px 10px; border-radius:7px; margin-top:6px;}
  .step-row-actions{display:flex; gap:8px; margin-top:8px;}
  .btn-sm{padding:7px 13px; font-size:12.5px; border-radius:7px;}

  .hist-item{display:flex; gap:10px; padding:8px 0; font-size:12.5px; border-bottom:1px dashed var(--border);}
  .hist-item:last-child{border-bottom:none;}
  .hist-item .hdot{width:6px; height:6px; border-radius:50%; background:var(--teal); margin-top:6px; flex:none;}
  .hist-item .htime{font-family:var(--mono); font-size:10.5px; color:var(--text-muted); white-space:nowrap;}

  .toast-wrap{position:fixed; top:70px; right:20px; z-index:200; display:flex; flex-direction:column; gap:8px;}
  .toast{background:var(--navy); color:#fff; padding:11px 16px; border-radius:9px; font-size:13px; box-shadow:0 10px 30px -10px rgba(0,0,0,.4); display:flex; align-items:center; gap:8px; animation:slidein .18s ease;}
  .toast.ok{background:var(--teal);}
  .toast.err{background:var(--red);}
  @keyframes slidein{from{opacity:0; transform:translateX(16px);} to{opacity:1; transform:translateX(0);}}

  .notif-panel{position:fixed; top:58px; right:16px; width:340px; max-height:70vh; overflow-y:auto; background:#fff; border-radius:12px; box-shadow:0 20px 50px -15px rgba(0,0,0,.35); border:1px solid var(--border); display:none; z-index:90;}
  .notif-panel.active{display:block;}
  .notif-panel-head{padding:14px 16px; border-bottom:1px solid var(--border); font-weight:700; font-size:13.5px; color:var(--navy);}
  .notif-item{padding:12px 16px; border-bottom:1px solid var(--border); font-size:12.5px; cursor:pointer;}
  .notif-item:hover{background:var(--bg);}
  .notif-item .nt{color:var(--text);}
  .notif-item .ntime{color:var(--text-muted); font-size:10.5px; margin-top:3px; font-family:var(--mono);}
  .notif-item.unread{background:#FBF8EF;}

  /* ---------- File manager ---------- */
  .btn-orange{background:var(--gold-bright); color:#fff;}
  .btn-orange:hover{filter:brightness(1.06);}
  .btn-outline-orange{background:#fff; color:var(--gold); border:1px solid #F7B98C;}
  .btn-outline-orange:hover{background:var(--gold-soft);}
  .fm-wrap{display:flex; background:var(--card); border:1px solid var(--border); border-radius:var(--radius); box-shadow:var(--shadow); min-height:calc(100vh - 120px); position:relative;}
  .fm-tree-pane{width:290px; flex:none; border-right:1px solid var(--border); display:flex; flex-direction:column; background:#FBFCFD; border-radius:var(--radius) 0 0 var(--radius);}
  .fm-tree-head{display:flex; align-items:center; gap:8px; padding:12px 12px 10px; border-bottom:1px solid var(--border);}
  .fm-tree-head input{flex:1; padding:8px 10px; border:1px solid var(--border); border-radius:7px; font-size:12.5px; font-style:italic;}
  .fm-tree-title{padding:10px 14px 6px; font-size:12px; color:var(--text-muted); font-style:italic; display:flex; justify-content:space-between; align-items:center;}
  .fm-tree{overflow-y:auto; flex:1; max-height:calc(100vh - 220px); padding-bottom:10px;}
  .fm-node{display:flex; align-items:center; gap:6px; padding:7px 10px; font-size:12.5px; cursor:pointer; border-bottom:1px solid #EEF1F5; color:var(--text); user-select:none;}
  .fm-node:hover{background:#F1F4F9;}
  .fm-node.active{background:var(--gold-soft); color:var(--gold); font-weight:600;}
  .fm-node.dim{color:var(--text-muted);}
  .fm-special{font-weight:600; color:var(--navy); border-bottom:1px solid var(--border);}
  .fm-special-ic{width:18px; text-align:center; flex:none;}
  .fm-node-name{overflow:hidden; text-overflow:ellipsis; white-space:nowrap;}
  .fm-caret{width:14px; flex:none; font-size:10px; color:var(--text-muted); text-align:center;}
  .fm-ficon{width:18px; height:14px; flex:none;}
  .km-ficon{width:38px; height:29px; flex:none;}
  .fm-main-pane{flex:1; min-width:0; padding:16px 22px 26px;}
  .fm-toolbar{display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:16px;}
  .fm-toolbar input{width:280px; padding:9px 12px; border:1px solid var(--border); border-radius:7px; font-size:13px;}
  .fm-toplinks{margin-left:auto; display:flex; gap:16px;}
  .fm-link{color:var(--gold-bright); cursor:pointer; background:none; border:none; padding:0; font-weight:600; font-size:12.5px;}
  .fm-link:hover{text-decoration:underline;}
  .fm-pop{position:absolute; right:22px; top:58px; width:340px; max-height:60vh; overflow-y:auto; background:#fff; border:1px solid var(--border); border-radius:10px; box-shadow:0 20px 50px -15px rgba(0,0,0,.3); z-index:20;}
  .fm-pop-head{display:flex; justify-content:space-between; align-items:center; padding:10px 14px; font-weight:700; font-size:13px; color:var(--navy); border-bottom:1px solid var(--border);}
  .fm-section-head{display:flex; align-items:center; justify-content:space-between; margin-bottom:6px;}
  .fm-section-head h3{font-size:16px;}
  .km-row{display:flex; align-items:center; gap:16px; padding:14px 4px; border-bottom:1px solid var(--border); cursor:pointer;}
  .km-row:hover{background:#FAFBFD;}
  .km-label{flex:1; font-weight:700; color:var(--navy); font-size:14px;}
  .km-count{font-weight:700; font-size:14px; min-width:30px; text-align:right; color:var(--text);}
  .km-toggle{width:22px; text-align:center; color:var(--text-muted); font-size:17px;}
  .km-stats{margin:4px 0 14px;}
  .km-stats .stat-card{padding:12px 16px;}
  .km-stats .stat-card .num{font-size:22px;}
  .km-actions{display:flex; gap:6px; justify-content:flex-end; flex-wrap:nowrap;}
  .km-step{font-size:11.5px; color:var(--text-muted); margin-top:3px;}
  .km-step b{color:var(--gold);}
  .km-filter-note{font-size:12px; color:var(--red); margin:-4px 0 10px; display:flex; gap:10px; align-items:center;}
  .km-body{padding:6px 0 12px 54px; border-bottom:1px solid var(--border);}
  .fm-table{width:100%; border-collapse:collapse;}
  .fm-table thead th{background:#EAF1FB; color:var(--navy); font-size:11px; text-transform:none; letter-spacing:0; font-weight:700;}
  .fm-table tbody td{font-size:12.5px; padding:9px 12px;}
  .fm-file-cell{max-width:240px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;}
  .fm-open{color:var(--gold-bright); font-weight:600; text-decoration:none; white-space:nowrap;}
  .fm-empty-note{font-size:12.5px; color:var(--text-muted); padding:10px 2px;}
  .fm-muted{color:var(--text-muted); font-weight:400;}
  .fm-crumb{font-size:12px; color:var(--text-muted); margin-bottom:10px;}
  .fm-crumb a{color:var(--gold-bright); cursor:pointer;}
  .fm-crumb a:hover{text-decoration:underline;}
  .fm-folder-head{display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:6px;}
  .fm-folder-head h3{font-size:17px; flex:1; min-width:180px; word-break:break-word;}
  .fm-folder-btns{display:flex; gap:6px; flex-wrap:wrap;}
  .fm-meta{display:flex; gap:14px; align-items:center; flex-wrap:wrap; font-size:12px; color:var(--text-muted);}
  .fm-meta b{color:var(--text);}
  .fm-desc{font-size:12.5px; color:var(--text); background:var(--bg); padding:8px 11px; border-radius:7px; margin-top:10px;}
  .fm-actions-links{display:flex; gap:8px; align-items:center; flex-wrap:wrap; font-size:12.5px; margin:12px 0 4px;}
  .fm-actions-links a{color:var(--gold-bright); cursor:pointer; font-weight:600;}
  .fm-actions-links a:hover{text-decoration:underline;}
  .fm-actions-links a.danger{color:var(--red);}
  .fm-actions-links .sep{color:var(--border);}
  .fm-tag{display:inline-block; font-size:10.5px; font-weight:700; padding:2px 9px; border-radius:10px;}
  .fm-tag.open{background:var(--teal-soft); color:var(--teal);}
  .fm-tag.project{background:#EAF1FB; color:var(--navy-soft);}
  .fm-tag.restricted{background:var(--red-soft); color:var(--red);}
  .fm-subhead{font-size:11px; text-transform:uppercase; letter-spacing:.06em; color:var(--text-muted); font-weight:700; margin:20px 0 9px;}
  .fm-sub-grid{display:grid; grid-template-columns:repeat(auto-fill, minmax(190px, 1fr)); gap:10px;}
  .fm-sub{display:flex; align-items:center; gap:9px; padding:10px 12px; border:1px solid var(--border); border-radius:8px; cursor:pointer; font-size:13px; background:#fff;}
  .fm-sub:hover{border-color:#F7B98C; background:var(--gold-soft);}
  .fm-report-count{padding:10px 14px; font-size:12px; color:var(--text-muted); border-bottom:1px solid var(--border);}
  .report-row td a{color:var(--navy-soft); cursor:pointer; font-weight:600;}
  .report-row.active{background:var(--gold-soft);}
  .perm-head{display:flex; align-items:center; gap:10px; font-family:var(--display); font-weight:700; color:var(--navy); font-size:15px; margin-bottom:14px;}
  .dual-listbox-buttons .orange{background:var(--gold-bright); color:#fff; border-color:var(--gold-bright);}
  .form-section-title{font-size:11.5px; text-transform:uppercase; letter-spacing:.06em; color:var(--text-muted); font-weight:700; margin:4px 0 10px;}
  .sig-box{display:flex; gap:14px; align-items:center; flex-wrap:wrap;}
  .sig-preview{width:220px; height:90px; border:1px dashed var(--border); border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:12px;
    background:repeating-conic-gradient(#f3f4f6 0% 25%, #fff 0% 50%) 50% / 16px 16px;}
  .sig-preview img{max-width:204px; max-height:78px;}
  .sig-controls{display:flex; flex-direction:column; gap:7px;}
  .sig-thumb{height:30px; max-width:110px; cursor:pointer; vertical-align:middle;}
  .sig-sheet-line{font-size:12.5px; margin-top:8px;}
  .sig-sheet-line a{color:var(--gold-bright); font-weight:600;}
  .sig-sheet-line.err{color:var(--red);}
  .doc-page-head{display:flex; align-items:center; gap:14px; margin-bottom:14px; flex-wrap:wrap;}
  .doc-page-head h2{font-size:20px; flex:1; min-width:200px;}
  .doc-page-card{margin-bottom:16px;}
  #docDetailView .detail-meta-grid{grid-template-columns:repeat(4, minmax(0,1fr)); margin-bottom:6px;}
  .doc-section-title{font-size:12px; margin:0 0 8px; color:var(--text-muted); text-transform:uppercase; letter-spacing:.05em;}
  .doc-section-head{font-size:15px; color:var(--navy); text-transform:none; letter-spacing:0; font-family:var(--display); margin:22px 0 8px;}
  .doc-table{width:100%; border-collapse:collapse;}
  .doc-table th{background:#EAF1FB; color:var(--navy); font-size:12px; font-weight:700; text-transform:none; letter-spacing:0; padding:9px 10px; border:1px solid #D6E2F3; text-align:center;}
  .doc-table td{font-size:12.5px; padding:9px 10px; border:1px solid var(--border); vertical-align:top;}
  .doc-table tr.cur td{background:#FFFBF5;}
  .doc-table a{color:var(--navy-soft); text-decoration:none; font-weight:500;}
  .doc-table a:hover{text-decoration:underline;}
  .doc-cur-tag{font-size:10px; font-weight:700; color:var(--gold); background:var(--gold-soft); padding:1px 7px; border-radius:9px; margin-left:4px;}
  @media (max-width: 880px){ #docDetailView .detail-meta-grid{grid-template-columns:1fr 1fr;} }
  .check-row{display:flex; align-items:center; gap:8px; font-size:13px; margin-bottom:9px;}
  .check-row input{width:auto !important;}

  .setup-banner{background:var(--gold-soft); border:1px solid #E9D9A6; color:#6E5309; padding:10px 14px; border-radius:9px; font-size:12.5px; margin-bottom:18px;}

  @media (max-width: 880px){
    .sidebar{width:0; padding:0; overflow:hidden; border:none;}
    .main{margin-left:0; width:100%; padding:20px 16px 60px;}
    .upload-grid{grid-template-columns:1fr;}
    .stat-row{grid-template-columns:1fr 1fr;}
    .user-meta{display:none;}
    .detail-meta-grid{grid-template-columns:1fr;}
    .fm-wrap{flex-direction:column;}
    .fm-tree-pane{width:100%; border-right:none; border-bottom:1px solid var(--border);}
    .fm-tree{max-height:260px;}
    .fm-toolbar input{width:100%;}
  }
</style>
<style id="themeV2">
/* ================================================================
   THEME v2 — soft "Cadra" look: Outfit type, black + pale-blue accents,
   20px cards, pill controls, sliding highlights, smooth page motion,
   and a dark mode (html[data-theme="dark"]).
   Overrides the base styles above; nothing else depends on it.
================================================================ */
:root{
  --ink:#0F1012; --ink-2:#2A2C31; --ink-fg:#FFFFFF;
  --sky:#C9DCF7; --sky-2:#DCE8FA; --sky-ink:#1D3A66;
  --navy:#0F1012; --navy-dark:#000; --navy-soft:#3A3D44;
  --teal:#1F8A5B; --teal-soft:#E3F3EA;
  --gold:#C2481B; --gold-bright:#E4572E; --gold-soft:#FCEAE3;
  --red:#C23A3A; --red-soft:#FBE7E7;
  --bg:#EEEFF1; --bg-2:#F6F7F8; --card:#FFFFFF; --border:#E6E8EC; --line:#EFF0F3;
  --text:#16171A; --text-muted:#7A7F88;
  --radius:20px;
  --shadow:0 1px 0 rgba(16,18,22,.03), 0 12px 32px -18px rgba(16,18,22,.18);
  --shadow-lg:0 30px 80px -30px rgba(16,18,22,.35);
  --display:'Outfit', system-ui, sans-serif; --body:'Outfit', system-ui, sans-serif;
  --ease-out:cubic-bezier(.22,1,.36,1); --ease-io:cubic-bezier(.65,0,.35,1);
  --pill-bg:#0F1012; --pill-fg:#FFFFFF;
  --field:#FFFFFF; --hover:#F4F5F7; --thead:#F7F8FA;
}
html[data-theme="dark"]{
  --ink:#F2F3F5; --ink-2:#D9DBDF; --ink-fg:#0F1012;
  --sky:#284A78; --sky-2:#1E3250; --sky-ink:#D6E5FB;
  --navy:#F2F3F5; --navy-soft:#B9BEC7;
  --teal:#4CC38A; --teal-soft:#15301F;
  --gold:#FF8A5C; --gold-bright:#FF6A3D; --gold-soft:#3A2016;
  --red:#FF7A7A; --red-soft:#3A1A1C;
  --bg:#0B0C0E; --bg-2:#111215; --card:#16171A; --border:#26282D; --line:#1F2125;
  --text:#ECEDEF; --text-muted:#8C919A;
  --shadow:0 1px 0 rgba(255,255,255,.02), 0 16px 40px -20px rgba(0,0,0,.8);
  --shadow-lg:0 30px 80px -30px rgba(0,0,0,.9);
  --pill-bg:#F2F3F5; --pill-fg:#0F1012;
  --field:#1C1D21; --hover:#1E2024; --thead:#1A1B1F;
  color-scheme:dark;
}
body{font-family:var(--body); letter-spacing:-.005em; background:
  radial-gradient(1200px 600px at 85% -10%, rgba(201,220,247,.45), transparent 60%),
  radial-gradient(900px 500px at -10% 110%, rgba(228,87,46,.06), transparent 60%), var(--bg);
  background-attachment:fixed; transition:background-color .35s var(--ease-out), color .35s var(--ease-out);}
html[data-theme="dark"] body{background:radial-gradient(1200px 600px at 85% -10%, rgba(40,74,120,.35), transparent 60%), var(--bg); background-attachment:fixed;}
h1,h2,h3,h4{font-family:var(--display); color:var(--text); letter-spacing:-.02em; font-weight:600;}
.view-head h2{font-size:30px; font-weight:500; letter-spacing:-.03em;}
.view .view > .view-head h2{font-size:21px;}
.view-sub{font-size:13.5px;}
:focus-visible{outline:2px solid var(--sky-ink); outline-offset:2px;}

/* page motion */
@keyframes riseIn{from{opacity:0; transform:translateY(10px);} to{opacity:1; transform:none;}}
.main > .view.active, #configHost > .view.active, #mastersHost > .view.active{animation:riseIn .6s var(--ease-out) both;}
.card, .stat-card, .fm-wrap{transition:box-shadow .3s var(--ease-out), transform .3s var(--ease-out), background-color .35s var(--ease-out), border-color .35s;}

/* top bar: light glass */
.topbar{background:rgba(238,239,241,.72); backdrop-filter:saturate(1.4) blur(14px); -webkit-backdrop-filter:saturate(1.4) blur(14px); border-bottom:1px solid transparent; height:64px; padding:0 22px;}
html[data-theme="dark"] .topbar{background:rgba(11,12,14,.72);}
.top-title{color:var(--text); font-size:17px; font-weight:600; display:flex; align-items:center; gap:10px; letter-spacing:-.02em;}
.top-title small{color:var(--text-muted); font-size:11px; letter-spacing:0; font-weight:400;}
.brand-mark{width:38px; height:38px; border-radius:12px; background:var(--ink); color:var(--ink-fg); display:flex; align-items:center; justify-content:center; font-weight:700; font-size:13px; flex:none; letter-spacing:-.02em;}
.icon-btn{width:40px; height:40px; border-radius:50%; background:var(--card); color:var(--text); box-shadow:var(--shadow); border:1px solid var(--border); transition:transform .25s var(--ease-out), background-color .3s;}
.icon-btn:hover{background:var(--hover); transform:translateY(-1px);}
.icon-btn svg{width:18px; height:18px;}
.notif-dot{background:var(--gold-bright); top:-2px; right:-2px; box-shadow:0 0 0 2px var(--bg);}
.user-chip{background:var(--card); border:1px solid var(--border); box-shadow:var(--shadow); padding:4px 14px 4px 4px; border-radius:999px;}
.user-avatar{width:32px; height:32px; background:var(--sky); color:var(--sky-ink); font-size:12px;}
.user-meta b{color:var(--text); font-size:13px;}
.user-meta span{color:var(--text-muted); font-size:11px;}

/* sidebar: floating rounded panel with a sliding pill */
.sidebar{top:64px; left:14px; bottom:14px; width:206px; background:var(--card); border:1px solid var(--border); border-radius:24px; box-shadow:var(--shadow); padding:14px 10px; transition:background-color .35s var(--ease-out), border-color .35s;}
.main{margin-left:232px; margin-top:64px; width:calc(100% - 232px); padding:22px 28px 60px;}
.nav-group-label{font-size:10.5px; letter-spacing:.09em; margin:14px 12px 8px; color:var(--text-muted); font-weight:600;}
.nav-item{position:relative; z-index:1; border-radius:999px; padding:10px 14px; color:var(--text); font-weight:500; font-size:14px; transition:color .45s var(--ease-out) .12s, background-color .2s;}
.nav-item .ic{display:inline-flex; width:18px; height:18px; align-items:center; justify-content:center;}
.nav-item .ic svg{width:18px; height:18px;}
.nav-item:hover{background:var(--hover);}
.has-slide-pill .nav-item.active, .has-slide-pill .nav-item.active:hover{background:transparent; color:var(--pill-fg);}
.nav-badge{background:var(--gold-bright); border-radius:999px; min-width:20px; text-align:center; padding:1px 6px; font-weight:600;}
.slide-pill{position:absolute; left:0; top:0; width:0; height:0; background:var(--pill-bg); border-radius:999px; z-index:0; pointer-events:none; opacity:0; transition:opacity .2s, background-color .35s;}
.slide-pill.on{opacity:1;}

/* cards */
.card, .stat-card, .master-card, .queue-card{border-radius:var(--radius); border:1px solid var(--border); box-shadow:var(--shadow); background:var(--card);}
.panel{padding:22px 24px;}
.fm-wrap{border-radius:24px; overflow:hidden; background:var(--card);}
.fm-tree-pane{background:var(--bg-2); border-radius:24px 0 0 24px;}
.fm-tree-head input, .fm-toolbar input{border-radius:999px; background:var(--field); padding:9px 14px;}
.fm-node{border-bottom:none; margin:1px 8px; border-radius:12px; padding:8px 10px; transition:background-color .2s, color .2s;}
.fm-node:hover{background:var(--hover);}
.fm-node.active{background:var(--ink); color:var(--ink-fg);}
.fm-node.active .fm-caret{color:var(--ink-fg);}
.fm-special{color:var(--text); border-bottom:none;}

/* stat cards like the video: 1st black, 2nd pale blue, rest white */
.stat-row, .km-stats{gap:14px;}
.stat-card{padding:18px 20px; min-height:104px; display:flex; flex-direction:column; justify-content:flex-end;}
.stat-card .num{font-family:var(--display); font-size:30px; font-weight:500; letter-spacing:-.03em; color:var(--text);}
.km-stats .stat-card .num{font-size:28px;}
.stat-card .lbl{font-size:12.5px; color:var(--text-muted); order:-1; margin:0 0 auto;}
.stat-row > .stat-card:nth-child(1), .km-stats > .stat-card:nth-child(1){background:var(--ink); border-color:var(--ink);}
.stat-row > .stat-card:nth-child(1) .num, .km-stats > .stat-card:nth-child(1) .num{color:var(--ink-fg);}
.stat-row > .stat-card:nth-child(1) .lbl, .km-stats > .stat-card:nth-child(1) .lbl{color:color-mix(in srgb, var(--ink-fg) 70%, transparent);}
.stat-row > .stat-card:nth-child(2), .km-stats > .stat-card:nth-child(2){background:var(--sky); border-color:var(--sky);}
.stat-row > .stat-card:nth-child(2) .num, .km-stats > .stat-card:nth-child(2) .num{color:var(--sky-ink);}
.stat-row > .stat-card:nth-child(2) .lbl, .km-stats > .stat-card:nth-child(2) .lbl{color:color-mix(in srgb, var(--sky-ink) 75%, transparent);}
.stat-card.clickable:hover{transform:translateY(-3px); box-shadow:var(--shadow-lg);}
.stat-card.stat-active{outline:2px solid var(--red); outline-offset:2px;}

/* buttons: pills */
.btn{border-radius:999px; padding:10px 20px; font-weight:500; font-size:14px; transition:transform .2s var(--ease-out), filter .2s, background-color .25s, box-shadow .25s;}
.btn:hover{transform:translateY(-1px);}
.btn:active{transform:translateY(0) scale(.98);}
.btn-sm{padding:7px 14px; font-size:13px;}
.btn-primary, .btn-teal{background:var(--ink); color:var(--ink-fg);}
.btn-primary:hover, .btn-teal:hover{filter:none; box-shadow:0 10px 24px -12px rgba(0,0,0,.5);}
.btn-ghost{background:var(--card); color:var(--text); border:1px solid var(--border);}
.btn-ghost:hover{background:var(--hover);}
.btn-orange, .btn-gold{background:var(--gold-bright); color:#fff;}
.btn-outline-orange{background:var(--card); color:var(--gold); border:1px solid color-mix(in srgb, var(--gold-bright) 45%, transparent);}
.btn-outline-orange:hover{background:var(--gold-soft);}
.btn-red{background:var(--red); color:#fff;}
.icon-btn-sm{border-radius:8px;}
.icon-btn-sm:hover{background:var(--hover); color:var(--text);}

/* fields */
.field label{font-weight:500; color:var(--text-muted);}
.field input, .field select, .field textarea, .picker-bar select, .master-add-row input, .workflow-add-row input, .workflow-add-row select, .status-edit-row input, .dual-listbox select{
  border-radius:14px; border:1px solid var(--border); background:var(--field); color:var(--text); transition:border-color .2s, box-shadow .2s;}
.field input:focus, .field select:focus, .field textarea:focus{border-color:var(--sky-ink); box-shadow:0 0 0 4px color-mix(in srgb, var(--sky) 55%, transparent); outline:none;}
select{color:var(--text); background-color:var(--field);}

/* tables */
thead th{background:var(--thead); color:var(--text-muted); font-weight:600; border-bottom:1px solid var(--line);}
tbody td{border-bottom:1px solid var(--line);}
tbody tr{transition:background-color .18s;}
tbody tr:hover{background:var(--hover);}
.fm-table thead th, .doc-table th{background:var(--thead); color:var(--text-muted); border-color:var(--line);}
.doc-table td{border-color:var(--line);}
.doc-table tr.cur td{background:color-mix(in srgb, var(--sky) 25%, transparent);}
.doc-table a, .report-row td a{color:var(--sky-ink);}
html[data-theme="dark"] .doc-table a, html[data-theme="dark"] .report-row td a{color:#9EC2F5;}
.drawing-code{background:var(--bg-2); color:var(--text); border-radius:8px;}

/* status badges */
.badge{border-radius:999px; font-weight:600; padding:4px 11px;}
.badge.st-published{background:var(--ink); color:var(--ink-fg);}
.badge.st-pending_review{background:var(--sky-2); color:var(--sky-ink);}
.badge.st-pending_review .dot{background:var(--sky-ink);}
.badge.st-approved{background:var(--teal-soft); color:var(--teal);}

/* modals */
.modal-overlay{background:rgba(12,13,16,.38); backdrop-filter:blur(6px); -webkit-backdrop-filter:blur(6px);}
.modal{background:var(--card); color:var(--text); border-radius:26px; box-shadow:var(--shadow-lg); border:1px solid var(--border); animation:modalIn .5s var(--ease-out);}
@keyframes modalIn{from{opacity:0; transform:translateY(14px) scale(.97);} to{opacity:1; transform:none;}}
.modal-head{border-bottom-color:var(--line) !important;}
.modal-foot{border-top-color:var(--line) !important;}

/* configurations: segmented tabs + pill row (both get sliding pills) */
.cfg-tabs-card{background:transparent; border:none; box-shadow:none; overflow:visible;}
.cfg-tabs{display:inline-flex; position:relative; gap:2px; padding:5px; background:var(--card); border:1px solid var(--border); border-radius:999px; box-shadow:var(--shadow);}
.cfg-tab{position:relative; z-index:1; border:0; margin:0; padding:9px 20px; border-radius:999px; font-weight:500; font-size:14px; color:var(--text-muted); background:transparent; transition:color .45s var(--ease-out) .12s;}
.cfg-tab.active{color:var(--pill-fg); background:transparent; border:0;}
.cfg-tabs:not(.has-slide-pill) .cfg-tab.active{background:var(--pill-bg);}
.cfg-pills{position:relative; padding:14px 2px 4px;}
.cfg-pill{position:relative; z-index:1; background:transparent; border:1px solid transparent; padding:8px 16px; font-weight:500; color:var(--text-muted); transition:color .45s var(--ease-out) .12s, background-color .2s;}
.cfg-pill:hover{background:var(--hover); color:var(--text); border-color:transparent;}
.cfg-pill.active, .cfg-pill.active:hover{background:transparent; color:var(--sky-ink); border-color:transparent;}
.cfg-pills:not(.has-slide-pill) .cfg-pill.active{background:var(--sky);}
.cfg-pills .slide-pill{background:var(--sky);}

/* misc surfaces */
.picker-bar{border-radius:20px;}
.master-item{background:var(--bg-2); border-radius:12px;}
.master-subitem{background:var(--card);}
.fm-sub{background:var(--card); border-radius:14px; transition:transform .25s var(--ease-out), border-color .2s, background-color .2s;}
.fm-sub:hover{transform:translateY(-2px); border-color:var(--border); background:var(--hover);}
.fm-pop{background:var(--card); border-radius:18px;}
.fm-desc{background:var(--bg-2);}
.dropzone{background:var(--bg-2); border-radius:18px; border-color:var(--border); transition:border-color .2s, background-color .2s;}
.dropzone.drag{border-color:var(--sky-ink); background:color-mix(in srgb, var(--sky) 40%, transparent); color:var(--sky-ink);}
.dropzone strong{color:var(--text);}
.filepill{background:var(--sky-2); color:var(--sky-ink);}
.progress-bar{background:var(--ink);}
.km-row:hover{background:var(--hover); border-radius:14px;}
.km-label{color:var(--text); font-weight:600;}
.fm-tag.project{background:var(--sky-2); color:var(--sky-ink);}
.step-chip.pending{background:var(--bg-2); color:var(--text-muted);}
.empty-state b{color:var(--text);}
.auth-hint{color:var(--text-muted);}
.setup-banner{border-radius:14px;}

/* dark mode: catch light inline backgrounds set by the app's scripts */
html[data-theme="dark"] [style*="background:#FFF6EC"], html[data-theme="dark"] [style*="background:#FFFBF5"],
html[data-theme="dark"] [style*="background:#FBF8EF"]{background:var(--gold-soft) !important; color:var(--text);}
html[data-theme="dark"] [style*="background:#E8F0FA"], html[data-theme="dark"] [style*="background:#EAF1FB"],
html[data-theme="dark"] [style*="background:#F1F4F9"]{background:var(--sky-2) !important; color:var(--sky-ink) !important;}
html[data-theme="dark"] [style*="background:#fff"], html[data-theme="dark"] [style*="background:#FAFBFC"],
html[data-theme="dark"] [style*="background:#FBFCFD"], html[data-theme="dark"] [style*="background:#FAFBFD"],
html[data-theme="dark"] [style*="background:#EEF0F4"]{background:var(--card) !important;}
html[data-theme="dark"] .sig-preview{background:#fff;}
html[data-theme="dark"] img.sig-thumb{background:#fff; border-radius:6px; padding:2px;}
html[data-theme="dark"] .multi-up-table th{background:var(--thead);}

html[data-theme="dark"] .btn-red{background:#E5484D; color:#fff;}
html[data-theme="dark"] .btn-orange, html[data-theme="dark"] .btn-gold{color:#fff;}
/* theme switch button icon swap */
.theme-btn .moon{display:block;} .theme-btn .sun{display:none;}
html[data-theme="dark"] .theme-btn .moon{display:none;} html[data-theme="dark"] .theme-btn .sun{display:block;}

@media (max-width: 880px){
  .sidebar{width:0; padding:0; border:none; left:0;}
  .main{margin-left:0; width:100%; padding:18px 14px 60px;}
  .view-head h2{font-size:24px;}
}
</style>
</head>
<body>

<!-- ============================================================ LOGIN / REGISTER ============================================================ -->
<div id="loginScreen">
  <div class="login-hero" aria-hidden="true">
    <img src="assets/login-banner.webp" alt="">
  </div>
  <div class="login-side">
    <img class="login-logo" src="assets/mp-logo.jpg" alt="MP Developers — Trust Forever">
    <h1 class="login-title">Document Management System</h1>
    <p class="login-sub">Sign in with your MP Developers account</p>
    <div class="auth-error" id="authError"></div>
    <div class="auth-info" id="authInfo"></div>
    <form id="loginForm" onsubmit="return handleLogin(event)">
      <div class="field"><label for="loginEmail">Email</label><input type="email" id="loginEmail" required autocomplete="username" placeholder="name@mpdevelopers.com"></div>
      <div class="field"><label for="loginPassword">Password</label>
        <div class="pw-wrap"><input type="password" id="loginPassword" required autocomplete="current-password" placeholder="Your password">
          <button type="button" class="pw-toggle" id="pwToggle" onclick="togglePasswordView()" aria-label="Show password">Show</button></div>
      </div>
      <div class="login-row"><button type="button" class="login-link" onclick="sendLoginPasswordReset()">Forgot password?</button></div>
      <button class="login-btn" type="submit" id="loginBtn">Sign In</button>
    </form>
    <div class="login-help">Accounts are created by your Admin &mdash; there's no self-registration. Don't have one yet? Ask the ERP team.</div>
    <div class="login-foot"><b>TRUST <span>FOREVER</span></b><br>&copy; <span id="loginYear">2026</span> MP Developers Pvt Ltd</div>
  </div>
</div>


<!-- ============================================================ APP SHELL ============================================================ -->
<div id="appShell">
  <div class="topbar">
    <div class="topbar-left">
      <div class="top-title"><span class="brand-mark">MP</span><span>MP DMS<small>Document Management</small></span></div>
    </div>
    <div class="topbar-right">
      <button class="icon-btn theme-btn" onclick="toggleTheme()" title="Switch light / dark" aria-label="Switch light or dark mode">
        <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <button class="icon-btn" id="notifBtn" onclick="toggleNotifPanel()" title="Notifications" aria-label="Notifications">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg><span class="notif-dot hidden" id="notifDot">0</span>
      </button>
      <div class="user-chip">
        <div class="user-avatar" id="userAvatar">?</div>
        <div class="user-meta"><b id="userName">&mdash;</b><span id="userRole">&mdash;</span></div>
      </div>
      <button class="icon-btn" onclick="handleLogout()" title="Sign out" aria-label="Sign out"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></svg></button>
    </div>
  </div>

  <div class="sidebar">
    <div class="nav-group-label">Document Management</div>
    <button class="nav-item active" data-view="filesView" onclick="openFmDashboard()"><span class="ic">&#128194;</span> Files<span class="nav-badge hidden" id="queueBadge" title="Files waiting for your review/approval">0</span></button>
    <button class="nav-item" data-view="fmReportsView" onclick="switchView('fmReportsView')"><span class="ic">&#128202;</span> Reports</button>
    <button class="nav-item" data-view="alertsView" onclick="switchView('alertsView')"><span class="ic">&#9888;</span> Alerts</button>
    <button class="nav-item" data-view="importDocsView" onclick="switchView('importDocsView')"><span class="ic">&#128229;</span> Import Old Docs</button>
    <div class="nav-group-label hidden" id="adminNavGroup">Admin</div>
    <button class="nav-item hidden" id="adminUsersNavBtn" data-view="usersView" onclick="switchView('usersView')"><span class="ic">&#128101;</span> Manage Users</button>
    <button class="nav-item hidden admin-master-nav" data-view="mastersView" onclick="switchView('mastersView')"><span class="ic">&#128451;</span> Masters</button>
    <button class="nav-item hidden admin-master-nav" data-view="configView" onclick="switchView('configView')"><span class="ic">&#9881;</span> Configurations</button>
  </div>

  <div class="main">

    <!-- ---------------- UPLOAD VIEW ---------------- -->
    <!-- ---------------- FILES (FILE MANAGER) VIEW ---------------- -->
    <div class="view active" id="filesView">
      <div class="fm-wrap">
        <div class="fm-tree-pane">
          <div class="fm-tree-head"><input type="text" id="fmTreeSearch" placeholder="Search folders&hellip;" oninput="onFmTreeFilter(this.value)"></div>
          <div class="fm-node fm-special" id="fmAllDocsNode" onclick="openFmAllDocs()"><span class="fm-caret"></span><span class="fm-special-ic">&#128196;</span><span class="fm-node-name">All Documents</span></div>
          <div class="fm-tree-title"><span>Folders</span><button class="fm-link" onclick="openFmDashboard()">Home</button></div>
          <div class="fm-tree" id="fmTree"><div class="master-empty">Loading&hellip;</div></div>
        </div>
        <div class="fm-main-pane">
          <div class="fm-toolbar">
            <input type="text" id="fmSearchInput" placeholder="Search files &mdash; drawing no., title, file name, project&hellip;" onkeydown="if(event.key==='Enter'){event.preventDefault(); fmQuickSearch();}">
            <button class="btn btn-primary btn-sm" style="width:auto;" onclick="fmQuickSearch()">Go</button>
            <button class="btn btn-ghost btn-sm" onclick="openAdvancedSearchModal()">Advanced Search</button>
            <div class="fm-toplinks">
              <button class="fm-link" onclick="toggleFmLinksPanel('quick')">My Quick Links</button>
              <button class="fm-link" onclick="toggleFmLinksPanel('subs')">Subscribed Folders</button>
            </div>
          </div>
          <div class="fm-pop hidden" id="fmLinksPanel"></div>
          <div id="fmMain"></div>
          <!-- All Documents (formerly the separate Documents page) -->
          <div id="fmDocsPanel" class="hidden">
            <div class="fm-section-head">
              <h3>All Documents</h3>
              <button class="fm-link" onclick="openFmDashboard()">&larr; Back</button>
            </div>
            <div class="fm-meta" style="margin-bottom:12px;">Every document you can access, across all folders. Click a row to open its approval timeline.</div>
            <div class="auth-hint hidden" id="projMismatchBar" style="margin:0 0 12px; padding:10px 14px; border-radius:8px; border-left:4px solid var(--gold-bright, #E8892B); background:#FFF6EC;"></div>
            <div class="doc-filter-row" style="margin-bottom:14px;">
              <div class="field" style="margin-bottom:0; min-width:220px;"><label>Folder</label><select id="filterFolder" onchange="applyDocFilters()"><option value="">All folders</option></select></div>
              <div class="field" style="margin-bottom:0;"><label>Project</label><select id="filterProject" onchange="applyDocFilters()"><option value="">All projects</option></select></div>
              <div class="field" style="margin-bottom:0;"><label>Department</label><select id="filterDepartment" onchange="applyDocFilters()"><option value="">All departments</option></select></div>
              <div class="field" style="margin-bottom:0;"><label>Document Category</label><select id="filterCategory" onchange="applyDocFilters()"><option value="">All document categories</option></select></div>
              <div class="field" style="margin-bottom:0;"><label>Status</label><select id="filterStatus" onchange="applyDocFilters()"><option value="">All statuses</option></select></div>
              <button class="btn btn-ghost btn-sm" style="align-self:flex-end;" onclick="clearDocFilters()">Clear filters</button>
            </div>
            <table class="fm-table">
              <thead><tr><th>Drawing No.</th><th>Title</th><th>Folder</th><th>Project</th><th>Version</th><th>Status</th><th>Updated</th></tr></thead>
              <tbody id="docsTableBody">
                <tr><td colspan="7"><div class="empty-state"><b>Loading&hellip;</b></div></td></tr>
              </tbody>
            </table>
            <div class="fm-empty-note hidden" id="docsLimitNote">Showing the 100 most recently updated documents. Use Search or Advanced Search to find older ones.</div>
          </div>
        </div>
      </div>
    </div>

    <!-- ---------------- MASTERS (one page, pick a master table) ---------------- -->
    <div class="view" id="mastersView">
      <div class="view-head"><h2>Master Tables</h2></div>
      <div class="card panel picker-bar">
        <label for="mastersPicker">Master Table <span style="color:var(--red);">*</span></label>
        <select id="mastersPicker" onchange="goSubView('mastersView')"></select>
        <button class="btn btn-primary btn-sm" style="width:auto;" onclick="goSubView('mastersView')">Go</button>
      </div>
      <div class="subview-empty" id="mastersEmpty">Select a master table to view and edit its data.</div>
      <div id="mastersHost"></div>
    </div>

    <!-- ---------------- CONFIGURATIONS (one page, pick a configuration) ---------------- -->
    <div class="view" id="configView">
      <div class="view-head"><h2>Configurations</h2></div>
      <div class="card cfg-tabs-card">
        <div class="cfg-tabs" id="configTabs"></div>
        <div class="cfg-pills" id="configPills"></div>
      </div>
      <div class="subview-empty" id="configEmpty">Choose a page above.</div>
      <div id="configHost"></div>
    </div>

    <!-- ---------------- DOCUMENT PAGE (#doc=<id>) ---------------- -->
    <div class="view" id="docDetailView">
      <div class="doc-page-head">
        <button class="btn btn-ghost btn-sm" onclick="closeDocPage()">&larr; Back</button>
        <h2 id="detailTitle">Document</h2>
        <a class="fm-link" id="detailNewTab" href="#" target="_blank" rel="noopener" title="Open this document in a new browser tab">Open in new tab &#8599;</a>
      </div>
      <div id="detailBody"></div>
    </div>

    <!-- ---------------- REPORTS VIEW ---------------- -->
    <div class="view" id="fmReportsView">
      <div class="view-head"><h2>Reports</h2></div>
      <div class="view-sub">File and folder reports. Click a report name to run it; every report can be exported to CSV (opens in Excel).</div>
      <div class="card" style="margin-bottom:16px;">
        <table>
          <thead><tr><th style="width:160px;">Category</th><th>Report Name</th><th>Report Description</th></tr></thead>
          <tbody>
            <tr class="report-row" data-report="files" onclick="openReport('files')"><td>Management</td><td><a>Files Details</a></td><td>This report will display the files details &mdash; folder, drawing no., version, status, uploader and dates.</td></tr>
            <tr class="report-row" data-report="approvers" onclick="openReport('approvers')"><td></td><td><a>Folder Approver Details</a></td><td>This report will display the Folder Approver and Reviewer details, with each folder's permissions.</td></tr>
          </tbody>
        </table>
      </div>
      <div id="reportPanel"></div>
    </div>

    <!-- ---------------- ALERTS VIEW ---------------- -->
    <div class="view" id="alertsView">
      <div class="view-head"><h2>Alerts</h2></div>
      <div class="view-sub">Files waiting longer than their review/approval turnaround time (TAT, from Set Parameter).</div>
      <div id="alertsPanel"></div>
    </div>

    <!-- ---------------- ROOT FOLDER VIEW (admin) ---------------- -->
    <div class="view" id="rootFolderView">
      <div class="view-head"><h2>Root Folder</h2><button class="btn btn-orange" onclick="switchView('projectsMasterView')">+ Add Project (Project Master)</button></div>
      <div class="view-sub">Top-level folders of the file tree. <b>Root folders are created only from projects:</b> every project in Masters &rarr; Project Master gets a root folder with its name automatically (sub-items such as towers become subfolders), and renaming the project renames the folder. To add a root folder, add a project. Open a folder to add subfolders (e.g. Design, ENGG, LEGAL), set its reviewers/approvers (Properties) and who can see it (Permissions).</div>
      <div class="card panel hidden" id="rootNonProjectNote" style="margin-bottom:14px; border-left:4px solid var(--gold-bright, #E8892B);"></div>
      <div class="card">
        <table>
          <thead><tr><th>Folder No.</th><th>Name</th><th>Subfolders</th><th>Access</th><th>Created By</th><th></th></tr></thead>
          <tbody id="rootFolderTableBody"><tr><td colspan="6"><div class="empty-state"><b>Loading&hellip;</b></div></td></tr></tbody>
        </table>
      </div>
    </div>

    <!-- ---------------- SET PARAMETER VIEW (admin) ---------------- -->
    <div class="view" id="setParamView">
      <div class="view-head"><h2>Set Parameter</h2></div>
      <div class="view-sub">System-wide file manager settings.</div>
      <div class="card panel" style="max-width:760px;">
        <form onsubmit="return saveDmsParams(event)">
          <div class="upload-grid">
            <div class="field full"><label>Allowed file types (comma-separated extensions)</label><input type="text" id="spAllowedExt" placeholder="pdf,dwg,jpg,docx,xlsx"><div class="auth-hint" style="margin-top:5px;">Leave empty to allow any file type.</div></div>
            <div class="field"><label>Maximum file size (MB)</label><input type="number" id="spMaxSize" min="0" max="2048"><div class="auth-hint" style="margin-top:5px;">0 = no limit.</div></div>
            <div class="field"><label>Folder number digits</label><input type="number" id="spFolderDigits" min="1" max="12"><div class="auth-hint" style="margin-top:5px;">e.g. 7 shows folder 31 as 0000031.</div></div>
            <div class="field"><label>Review TAT (days)</label><input type="number" id="spReviewTat" min="0" max="365"></div>
            <div class="field"><label>Approval TAT (days)</label><input type="number" id="spApprovalTat" min="0" max="365"></div>
            <div class="field full"><label class="check-row" style="margin:0;"><input type="checkbox" id="spSigSheet"> Add a signature sheet (names, roles, dates &amp; signatures of everyone who approved) as the first page of published PDF/image files</label></div>
            <div class="full"><button class="btn btn-orange" type="submit">Save Parameters</button></div>
          </div>
        </form>
      </div>
    </div>

    <!-- ---------------- EMAIL CONFIGURATION VIEW (admin) ---------------- -->
    <div class="view" id="emailConfigView">
      <div class="view-head"><h2>Email Configuration</h2></div>
      <div class="view-sub">Email alerts alongside the in-app notifications.</div>
      <div class="setup-banner" style="max-width:760px;">Emails are sent by the Firebase <b>Trigger Email</b> extension (Firebase console &rarr; Extensions &rarr; "Trigger Email from Firestore", collection <b>mail</b>, with your company SMTP details). Until it's installed, emails are only queued in the <b>mail</b> collection, not sent.</div>
      <div class="card panel" style="max-width:760px;">
        <form onsubmit="return saveEmailConfig(event)">
          <label class="check-row" style="font-weight:600;"><input type="checkbox" id="ecEnabled"> Send email alerts</label>
          <div class="upload-grid" style="margin-top:10px;">
            <div class="field"><label>Sender name</label><input type="text" id="ecFromName" placeholder="MP DMS"></div>
            <div class="field"><label>Sender address <span style="font-weight:400;">(optional)</span></label><input type="email" id="ecFromAddress" placeholder="dms@mpdevelopers.com"></div>
            <div class="field"><label>Reply-to <span style="font-weight:400;">(optional)</span></label><input type="email" id="ecReplyTo"></div>
            <div class="field"><label>App link in emails <span style="font-weight:400;">(optional)</span></label><input type="url" id="ecAppUrl" placeholder="https://&hellip;/dms/"></div>
          </div>
          <div class="form-section-title" style="margin-top:6px;">Send an email when</div>
          <label class="check-row"><input type="checkbox" id="ecOnTask"> A file needs someone's review or approval (and reminders from Alerts)</label>
          <label class="check-row"><input type="checkbox" id="ecOnRejected"> An uploader's file is rejected</label>
          <label class="check-row"><input type="checkbox" id="ecOnPublished"> An uploader's file is approved &amp; published</label>
          <label class="check-row"><input type="checkbox" id="ecOnSubscribed"> A file is added to a folder someone subscribed to</label>
          <div style="display:flex; gap:10px; margin-top:14px;">
            <button class="btn btn-orange" type="submit">Save</button>
            <button class="btn btn-ghost" type="button" onclick="sendTestEmail()">Send test email to me</button>
          </div>
        </form>
      </div>
    </div>

    <!-- ---------------- MOVE FILE LOCATION VIEW (admin) ---------------- -->
    <div class="view" id="moveFilesView">
      <div class="view-head"><h2>Moving Location For Historic Files</h2></div>
      <div class="view-sub">Move every file uploaded to one folder within a date range into another folder. Use <b>(Unfiled)</b> as the source to file documents uploaded before folders existed.</div>
      <div class="card panel">
        <div class="upload-grid" style="max-width:none;">
          <div class="field"><label>From Date <span style="color:var(--red);">*</span></label><input type="date" id="mfFrom" onchange="loadMoveCandidates()"></div>
          <div class="field"><label>To Date <span style="color:var(--red);">*</span></label><input type="date" id="mfTo" onchange="loadMoveCandidates()"></div>
          <div class="field"><label>Files Source Path <span style="color:var(--red);">*</span></label><select id="mfSource" onchange="loadMoveCandidates()"></select></div>
          <div class="field"><label>Files Destination Path</label><select id="mfDest"></select></div>
          <div class="field"><label>Total Files</label><div style="font-size:15px; font-weight:700; color:var(--gold-bright); padding-top:6px;" id="mfTotal">0</div></div>
          <div class="field" style="display:flex; align-items:flex-end;"><button class="btn btn-primary" style="width:auto;" id="mfGoBtn" onclick="runMoveFiles()">Go</button></div>
        </div>
      </div>
    </div>

    <!-- ---------------- IMPORT OLD DOCUMENTS VIEW (admin) ---------------- -->
    <div class="view" id="importDocsView">
      <div class="view-head"><h2>Import Old Documents</h2></div>
      <div class="view-sub">Bring old files into DMS as <b>Published</b>. They skip review and approval, and no one is notified. Choose a folder from your computer and its subfolders are recreated in DMS. The Audit Trail shows each file as <i>Imported as Published</i> by you.</div>
      <div class="card panel" style="margin-bottom:14px;">
        <div class="upload-grid" style="max-width:none;">
          <div class="field"><label>Import into (DMS folder) <span style="color:var(--red);">*</span></label><select id="imDest" onchange="imRenderPreview()"></select></div>
          <div class="field"><label>Files from your computer <span style="color:var(--red);">*</span></label>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-outline-orange btn-sm" onclick="document.getElementById('imDirInput').click()">&#128193; Choose a folder&hellip;</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="document.getElementById('imFileInput').click()">Choose files&hellip;</button>
            </div>
            <input type="file" id="imDirInput" webkitdirectory directory multiple hidden onchange="imFilesChosen(this)">
            <input type="file" id="imFileInput" multiple hidden onchange="imFilesChosen(this)">
            <div class="fm-muted" style="font-size:12px; margin-top:6px;" id="imPicked">Nothing chosen yet.</div>
          </div>
          <div class="field"><label>Project</label><select id="imProject" onchange="imRenderPreview()"><option value="">(Taken from the DMS folder)</option></select></div>
          <div class="field"><label>Department</label><select id="imDepartment"><option value="">(Leave blank)</option></select></div>
          <div class="field"><label>Document Category</label><select id="imCategory"><option value="">(Leave blank)</option></select></div>
          <div class="field"><label>Revision</label><input type="text" id="imRevision" placeholder="Optional, e.g. R0"></div>
          <div class="field"><label>Drawing / Document No.</label>
            <select id="imDocNo" onchange="imRenderPreview()">
              <option value="prefix">Start of the file name (up to the first space)</option>
              <option value="name">Whole file name (without extension)</option>
              <option value="blank">Leave blank</option>
            </select></div>
        </div>
        <label class="im-check"><input type="checkbox" id="imKeepTop" checked onchange="imRenderPreview()"> Create the chosen folder itself inside the DMS folder (untick to put its contents straight in)</label>
        <label class="im-check"><input type="checkbox" id="imSkipDup" checked> Skip files already in the same DMS folder with the same file name (safe to run again)</label>
        <label class="im-check"><input type="checkbox" id="imIgnoreLimits" onchange="imRenderPreview()"> Ignore the file-type and size limits in Set Parameter for this import</label>
      </div>
      <div class="card panel hidden" id="imSummaryCard" style="margin-bottom:14px;">
        <div id="imSummary" style="font-size:13.5px;"></div>
        <div class="hidden" id="imProgWrap" style="margin-top:12px;">
          <div style="height:8px; background:var(--bg); border-radius:6px; overflow:hidden;"><div id="imProgBar" style="height:100%; width:0; background:var(--gold-bright, #E8892B); transition:width .2s;"></div></div>
          <div class="fm-muted" style="font-size:12px; margin-top:6px;" id="imProgText"></div>
        </div>
        <div style="display:flex; gap:10px; margin-top:14px; flex-wrap:wrap;">
          <button class="btn btn-primary" style="width:auto;" id="imStartBtn" onclick="startImport()">Start import</button>
          <button class="btn btn-ghost hidden" id="imStopBtn" onclick="stopImport()">Stop</button>
          <button class="btn btn-ghost" id="imClearBtn" onclick="clearImport()">Clear</button>
        </div>
      </div>
      <div class="card hidden" id="imTableCard">
        <table>
          <thead><tr><th style="width:50px;">#</th><th>File &rarr; DMS location</th><th style="width:90px;">Size</th><th style="width:200px;">Status</th></tr></thead>
          <tbody id="imTableBody"></tbody>
        </table>
      </div>
    </div>

    <!-- ---------------- TRANSFER RIGHTS VIEW (admin) ---------------- -->
    <div class="view" id="transferRightsView">
      <div class="view-head"><h2>Transfer Rights</h2></div>
      <div class="view-sub">Hand an employee's folder permissions, reviewer/approver duties, subscriptions and pending tasks to someone else (e.g. when they leave or change roles).</div>
      <div class="card panel" style="margin-bottom:14px;">
        <div style="display:flex; gap:12px; align-items:flex-end; flex-wrap:wrap;">
          <div class="field" style="min-width:320px; margin-bottom:0;"><label>Employee Name <span style="color:var(--red);">*</span></label><select id="trFrom"></select></div>
          <button class="btn btn-primary" style="width:auto;" onclick="loadTransferRights()">Go</button>
        </div>
      </div>
      <div class="hidden" id="trResult">
        <div class="card panel" style="margin-bottom:14px;">
          <div style="display:flex; gap:12px; align-items:flex-end; flex-wrap:wrap;">
            <div class="field" style="min-width:320px; margin-bottom:0;"><label>Transfer Rights To <span style="color:var(--red);">*</span></label><select id="trTo"></select></div>
            <button class="btn btn-orange" onclick="submitTransferRights()">Transfer</button>
          </div>
          <div style="margin-top:12px; font-size:13px;" id="trTasksNote"></div>
        </div>
        <div class="card">
          <table>
            <thead><tr><th style="width:40px;"><input type="checkbox" id="trAllCb" checked style="width:auto;" onchange="toggleAllTransfer(this)"></th><th>Folder Name</th><th>Rights</th></tr></thead>
            <tbody id="trTableBody"></tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ---------------- MANAGE USERS VIEW (admin only) ---------------- -->
    <div class="view" id="usersView">
      <div class="view-head"><h2>Manage Users</h2><div style="display:flex; gap:8px;"><button class="btn btn-outline-orange" onclick="openBulkUpload('users')">&#8679; Bulk Upload</button><button class="btn btn-teal" onclick="openCreateUserModal()">+ Create User</button></div></div>
      <div class="view-sub">Create accounts and enable/disable access. There's no public self-registration &mdash; this is the only way new accounts get created.</div>
      <div class="card">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Department</th><th>Signature</th><th>Status</th><th></th></tr></thead>
          <tbody id="usersTableBody">
            <tr><td colspan="7"><div class="empty-state"><b>Loading&hellip;</b></div></td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ---------------- MANAGE PROJECTS VIEW (admin only) ---------------- -->
    <div class="view" id="projectsMasterView">
      <div class="view-head"><h2>Manage Projects</h2><div style="display:flex; gap:8px;"><button class="btn btn-outline-orange" onclick="openBulkUpload('projectMasters')">&#8679; Bulk Upload</button><button class="btn btn-teal" onclick="openCreateMasterModal('projectMasters')">+ Create Project</button></div></div>
      <div class="view-sub">Feeds the Project dropdown on Upload and the document filters. <b>Each project automatically gets a folder in Files</b>, and each sub-item gets a subfolder inside it. Click an entry to expand and add sub-items (e.g. towers/blocks) under it. Entries in use by an existing document can't be edited or deleted.</div>
      <div class="card panel" style="max-width:640px;" id="projectsMasterPanel"></div>
    </div>

    <!-- ---------------- MANAGE DEPARTMENTS VIEW (admin only) ---------------- -->
    <div class="view" id="departmentsMasterView">
      <div class="view-head"><h2>Manage Departments</h2><div style="display:flex; gap:8px;"><button class="btn btn-outline-orange" onclick="openBulkUpload('departmentMasters')">&#8679; Bulk Upload</button><button class="btn btn-teal" onclick="openCreateMasterModal('departmentMasters')">+ Create Department</button></div></div>
      <div class="view-sub">Feeds the Department dropdown on Upload, Create User, and the Documents filter. Entries in use can't be edited or deleted.</div>
      <div class="card panel" style="max-width:640px;" id="departmentsMasterPanel"></div>
    </div>

    <!-- ---------------- MANAGE CATEGORIES VIEW (admin only) ---------------- -->
    <div class="view" id="categoriesMasterView">
      <div class="view-head"><h2>Manage Document Categories</h2><div style="display:flex; gap:8px;"><button class="btn btn-outline-orange" onclick="openBulkUpload('categoryMasters')">&#8679; Bulk Upload</button><button class="btn btn-teal" onclick="openCreateMasterModal('categoryMasters')">+ Create Document Category</button></div></div>
      <div class="view-sub">Feeds the Document Category dropdown on Upload, Import and the Documents filter. <b>Click &#127970; Departments on a category to choose which departments it belongs to</b>; Upload then shows only the categories of the department picked. A category with no departments set is shown for every department. Click an entry to add sub-items (e.g. document types). Entries in use can't be renamed or deleted.</div>
      <div class="card panel" style="max-width:640px;" id="categoriesMasterPanel"></div>
    </div>


    <!-- ---------------- MANAGE ROLES VIEW (admin only) ---------------- -->
    <div class="view" id="rolesMasterView">
      <div class="view-head"><h2>Manage Roles</h2><div style="display:flex; gap:8px;"><button class="btn btn-outline-orange" onclick="openBulkUpload('roleMasters')">&#8679; Bulk Upload</button><button class="btn btn-teal" onclick="openCreateRoleModal()">+ Create Role</button></div></div>
      <div class="view-sub">Feeds the Role dropdown on Create User and Workflow Configuration. Renaming a role is always safe (accounts reference the role by ID, not name) &mdash; but a role assigned to an existing user or workflow step can't be deleted. <b>Admin</b> is a built-in role and can't be edited or removed.</div>
      <div class="card panel" style="max-width:640px;" id="rolesMasterPanel"></div>
    </div>

    <!-- ---------------- WORKFLOW CONFIGURATION VIEW (admin only) ---------------- -->
    <div class="view" id="workflowConfigView">
      <div class="view-head"><h2>Workflow Configuration</h2></div>
      <div class="view-sub">Configure the document approval workflows. Changes only apply to documents uploaded <b>after</b> saving.</div>

      <div id="wfPanelDms">
        <div class="view-sub" style="margin-bottom:12px;">One workflow per Document Category &mdash; click a category to configure it directly. No manual ordering needed: add mappings with a Role, a From Status, and a To Status, and the sequence is worked out by matching each step&rsquo;s To Status to the next step&rsquo;s From Status. Steps sharing a From Status run in parallel.</div>
        <div class="card panel" id="workflowConfigPanel"></div>
      </div>

    </div>

    <!-- ---------------- STATUS LABELS VIEW (admin only) ---------------- -->
    <div class="view" id="statusConfigView">
      <div class="view-head"><h2>Status Labels</h2><button class="btn btn-teal" onclick="openCreateStatusModal()">+ Create Status</button></div>
      <div class="view-sub">The 5 built-in statuses drive the real document lifecycle &mdash; you can rename their display text but not remove them. Custom statuses are additional reference values usable in Workflow Configuration's From/To Status mappings.</div>
      <div class="card panel" id="statusConfigPanel"></div>
    </div>

    <!-- ---------------- PAGE ACCESS VIEW (admin only) ---------------- -->
    <!-- ---------------- USER ACCESS VIEW (admin only) ---------------- -->
    <div class="view" id="userAccessView">
      <div class="view-head"><h2>User Access</h2></div>
      <div class="view-sub">Select a user to configure their roles, project assignments, and page access in one place. <b>Admin</b> always has full access and is not listed here.</div>
      <div class="card panel" style="margin-bottom:16px;">
        <div class="field" style="max-width:360px; margin-bottom:0;">
          <label>User</label>
          <select id="uaUserSelect" onchange="renderUserAccessPanel()"><option value="">Select a user&hellip;</option></select>
        </div>
      </div>
      <div id="uaPanel"></div>
    </div>

  </div>
</div>

<div class="notif-panel" id="notifPanel">
  <div class="notif-panel-head">Notifications</div>
  <div id="notifList"></div>
</div>

<!-- ---------------- DOCUMENT DETAIL MODAL ---------------- -->

<!-- ---------------- DECISION MODAL (approve/reject remarks) ---------------- -->
<div class="modal-overlay" id="decisionModalOverlay">
  <div class="modal">
    <div class="modal-head"><h3 id="decisionTitle">Step Decision</h3><button class="modal-close" onclick="closeModal('decisionModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <p id="decisionDesc" style="font-size:13px; color:var(--text-muted); margin-top:0;"></p>
      <div class="field hidden" id="signatureField">
        <label class="check-row" style="align-items:flex-start; background:var(--gold-soft); border:1px solid #F7B98C; border-radius:8px; padding:11px 12px; margin:0; font-weight:500; line-height:1.45;">
          <input type="checkbox" id="signatureConfirm" style="margin-top:3px;">
          <span id="signatureText">I confirm I am approving and publishing this document. This is recorded as my digital signature.</span>
        </label>
      </div>
      <div class="field">
        <label id="remarksLabel">Remarks</label>
        <textarea id="decisionRemarks" rows="3" placeholder="Optional comments&hellip;"></textarea>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal('decisionModalOverlay')">Cancel</button>
      <button class="btn" id="decisionConfirmBtn">Confirm</button>
    </div>
  </div>
</div>

<!-- ---------------- RESUBMIT MODAL ---------------- -->
<div class="modal-overlay" id="resubmitModalOverlay">
  <div class="modal">
    <div class="modal-head"><h3 id="resubTitle">Submit Revised Version</h3><button class="modal-close" onclick="closeModal('resubmitModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <div class="auth-hint hidden" id="resubNote" style="margin:0 0 12px;"></div>
      <div class="field"><label>New file</label>
        <label class="dropzone" id="resubDropzone" for="resubFileInput">
          <div id="resubDzText"><strong>Click to choose a file</strong></div>
          <div id="resubFilePillWrap"></div>
        </label>
        <input type="file" id="resubFileInput" class="hidden">
      </div>
      <div class="field"><label>New revision label</label><input type="text" id="resubRevision" placeholder="e.g., Rev-B"></div>
      <div class="progress-wrap" id="resubProgressWrap"><div class="progress-bar" id="resubProgressBar"></div></div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal('resubmitModalOverlay')">Cancel</button>
      <button class="btn btn-teal" id="resubmitConfirmBtn" onclick="submitResubmission()">Submit Revised Version</button>
    </div>
  </div>
</div>

<!-- ---------------- CREATE USER MODAL (admin only) ---------------- -->
<div class="modal-overlay" id="createUserModalOverlay" data-protected="true">
  <div class="modal">
    <div class="modal-head"><h3>Create User</h3><button class="modal-close" onclick="closeCreateUserModal()">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label>Full name</label><input type="text" id="newUserName"></div>
      <div class="field"><label>Email</label><input type="email" id="newUserEmail" autocomplete="off"></div>
      <div class="field"><label>Temporary password</label><input type="text" id="newUserPassword" minlength="6" placeholder="At least 6 characters"></div>
      <div class="field">
        <label>Role</label>
        <select id="newUserRole">
          <option value="">Select role&hellip;</option>
        </select>
      </div>
      <div class="field"><label>Department <span style="font-weight:400; color:var(--text-muted);">(optional)</span></label>
        <select id="newUserDept"><option value="">Select department&hellip; (or leave blank)</option></select>
      </div>
      <div class="field">
        <label>Additional Roles <span style="font-weight:400; color:var(--text-muted);">(optional)</span></label>
        <div class="dual-listbox">
          <div class="dual-listbox-col"><label>Available</label><select id="newUserRolesAvailable" multiple></select></div>
          <div class="dual-listbox-buttons">
            <button type="button" onclick="moveDualListbox('newUserRolesAvailable','newUserRolesSelected')">&gt;</button>
            <button type="button" onclick="moveDualListbox('newUserRolesSelected','newUserRolesAvailable')">&lt;</button>
          </div>
          <div class="dual-listbox-col"><label>Selected</label><select id="newUserRolesSelected" multiple></select></div>
        </div>
        <div class="auth-hint">Someone can hold their main Role above plus any of these &mdash; their access becomes the combination of all of them.</div>
      </div>
      <div class="auth-hint" style="margin-top:0;">Share the email and temporary password with them directly &mdash; there's no automated invite email in this build. They can sign in right away.</div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeCreateUserModal()">Cancel</button>
      <button class="btn btn-teal" id="createUserConfirmBtn" onclick="submitCreateUser()">Create User</button>
    </div>
  </div>
</div>

<!-- ---------------- CREATE STATUS MODAL (admin only) ---------------- -->
<div class="modal-overlay" id="createStatusModalOverlay">
  <div class="modal">
    <div class="modal-head"><h3>Create Status</h3><button class="modal-close" onclick="closeModal('createStatusModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label>Status name</label><input type="text" id="createStatusName" placeholder="e.g. Under Legal Review" onkeydown="if(event.key==='Enter'){event.preventDefault(); submitCreateStatus();}"></div>
      <div class="auth-hint">This becomes available as a From/To Status option in Workflow Configuration mappings &mdash; it's a reference label, not an actual state a document can be in.</div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal('createStatusModalOverlay')">Cancel</button>
      <button class="btn btn-teal" onclick="submitCreateStatus()">Create Status</button>
    </div>
  </div>
</div>

<!-- ---------------- DOCUMENT SUBMITTED SUCCESS MODAL ---------------- -->
<div class="modal-overlay" id="docSubmittedModalOverlay" style="z-index:9999;">
  <div class="modal" style="max-width:420px; text-align:center;">
    <div class="modal-body" style="padding:36px 32px 24px;">
      <div style="font-size:52px; margin-bottom:16px;">&#9989;</div>
      <h2 style="margin:0 0 10px; font-size:22px; color:var(--navy);">Document Submitted!</h2>
      <div id="docSubmittedDetails" style="font-size:14px; color:var(--text-muted); margin-bottom:24px;"></div>
      <button class="btn btn-orange" style="width:100%; padding:12px;" onclick="closeDocSubmittedModal()">OK</button>
    </div>
  </div>
</div>


<!-- ---------------- EDIT USER MODAL (admin only) ---------------- -->
<div class="modal-overlay" id="editUserModalOverlay">
  <div class="modal">
    <div class="modal-head"><h3>Edit User</h3><button class="modal-close" onclick="closeModal('editUserModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label>Full name</label><input type="text" id="editUserName"></div>
      <div class="field"><label>Email <span style="font-weight:400; color:var(--text-muted);">(can't be changed here)</span></label>
        <input type="email" id="editUserEmail" disabled style="background:var(--bg); color:var(--text-muted);">
      </div>
      <div class="field"><label>Role</label><select id="editUserRole"></select></div>
      <div class="field"><label>Department <span style="font-weight:400; color:var(--text-muted);">(optional)</span></label>
        <select id="editUserDept"><option value="">Select department&hellip; (or leave blank)</option></select>
      </div>
      <div class="field">
        <label>Additional Roles <span style="font-weight:400; color:var(--text-muted);">(optional)</span></label>
        <div class="dual-listbox">
          <div class="dual-listbox-col"><label>Available</label><select id="editUserRolesAvailable" multiple></select></div>
          <div class="dual-listbox-buttons">
            <button type="button" onclick="moveDualListbox('editUserRolesAvailable','editUserRolesSelected')">&gt;</button>
            <button type="button" onclick="moveDualListbox('editUserRolesSelected','editUserRolesAvailable')">&lt;</button>
          </div>
          <div class="dual-listbox-col"><label>Selected</label><select id="editUserRolesSelected" multiple></select></div>
        </div>
        <div class="auth-hint">They hold their main Role above plus any of these &mdash; access becomes the combination of all of them.</div>
      </div>
      <div class="field">
        <label>Status</label>
        <select id="editUserStatus">
          <option value="enabled">Enabled</option>
          <option value="disabled">Disabled</option>
        </select>
        <div class="auth-hint hidden" id="editUserSelfNote" style="margin-top:6px;">You can't disable your own account.</div>
      </div>
      <div class="field">
        <label>Signature <span style="font-weight:400; color:var(--text-muted);">(shown on the signature sheet of files this person approves)</span></label>
        <div class="sig-box">
          <div class="sig-preview" id="editUserSigPreview"></div>
          <div class="sig-controls">
            <label class="btn btn-ghost btn-sm" style="cursor:pointer; margin:0;">Choose photo&hellip;<input type="file" id="editUserSigFile" accept="image/png,image/jpeg,image/webp" class="hidden" onchange="onSignatureFileChosen()"></label>
            <label class="check-row" style="margin:0; font-size:12px;"><input type="checkbox" id="editUserSigCleanBg" checked onchange="onSignatureFileChosen()"> Remove white background</label>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-orange btn-sm hidden" id="editUserSigSaveBtn" onclick="saveUserSignature()">Save signature</button>
              <button type="button" class="btn btn-ghost btn-sm hidden" id="editUserSigRemoveBtn" onclick="removeUserSignature()" style="color:var(--red);">Remove</button>
            </div>
            <div class="auth-hint" style="margin:0;" id="editUserSigNote"></div>
          </div>
        </div>
        <div class="auth-hint">Tip: sign in dark ink on plain white paper and take a straight, well-lit photo &mdash; the background is removed automatically.</div>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="sendUserPasswordReset()" style="margin-top:4px;">Send Password Reset Email</button>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal('editUserModalOverlay')">Cancel</button>
      <button class="btn btn-teal" id="editUserConfirmBtn" onclick="submitEditUser()">Save Changes</button>
    </div>
  </div>
</div>

<!-- ---------------- CREATE PROJECT/DEPARTMENT/CATEGORY MODAL (admin only) ---------------- -->
<!-- ---------------- CATEGORY → DEPARTMENTS MODAL ---------------- -->
<div class="modal-overlay" id="catDeptModalOverlay">
  <div class="modal">
    <div class="modal-head"><h3>Departments for this Category</h3><button class="modal-close" onclick="closeModal('catDeptModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <div class="auth-hint" style="margin:0 0 12px;" id="cdInfo"></div>
      <div style="display:flex; gap:12px; margin-bottom:8px; font-size:12.5px;">
        <a onclick="document.querySelectorAll('.cd-cb').forEach(c=>c.checked=true)">Tick all</a>
        <a onclick="document.querySelectorAll('.cd-cb').forEach(c=>c.checked=false)">Clear</a>
      </div>
      <div id="cdList" style="max-height:320px; overflow:auto; border:1px solid var(--border); border-radius:8px; padding:6px 10px;"></div>
      <div class="fm-muted" style="font-size:12.5px; margin-top:10px;">Leave everything unticked to show this category for <b>all</b> departments.</div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal('catDeptModalOverlay')">Cancel</button>
      <button class="btn btn-teal" id="cdSaveBtn" onclick="saveCategoryDepartments()">Save</button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="createMasterModalOverlay">
  <div class="modal">
    <div class="modal-head"><h3 id="createMasterModalTitle">Create Entry</h3><button class="modal-close" onclick="closeModal('createMasterModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label id="createMasterModalLabel">Name</label><input type="text" id="createMasterModalInput" onkeydown="if(event.key==='Enter'){event.preventDefault(); submitCreateMasterModal();}"></div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal('createMasterModalOverlay')">Cancel</button>
      <button class="btn btn-teal" id="createMasterModalConfirmBtn" onclick="submitCreateMasterModal()">Create</button>
    </div>
  </div>
</div>

<!-- ---------------- CREATE ROLE MODAL (admin only) ---------------- -->
<div class="modal-overlay" id="createRoleModalOverlay">
  <div class="modal">
    <div class="modal-head"><h3>Create Role</h3><button class="modal-close" onclick="closeModal('createRoleModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label>Role name</label><input type="text" id="createRoleNameInput" placeholder="e.g. Legal Reviewer" onkeydown="if(event.key==='Enter'){event.preventDefault(); submitCreateRole();}"></div>
      <div class="field"><label>Department <span style="font-weight:400; color:var(--text-muted);">(optional)</span></label>
        <select id="createRoleDeptSelect"><option value="">Select department&hellip; (or leave blank)</option></select>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal('createRoleModalOverlay')">Cancel</button>
      <button class="btn btn-teal" id="createRoleConfirmBtn" onclick="submitCreateRole()">Create Role</button>
    </div>
  </div>
</div>

<!-- ---------------- CREATE / RENAME FOLDER MODAL ---------------- -->
<div class="modal-overlay" id="createFolderModalOverlay">
  <div class="modal">
    <div class="modal-head"><h3 id="cfTitle">New Folder</h3><button class="modal-close" onclick="closeModal('createFolderModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <div class="auth-hint" style="margin:0 0 12px;" id="cfParent"></div>
      <div class="field"><label>Folder name</label><input type="text" id="cfName" maxlength="80" onkeydown="if(event.key==='Enter'){event.preventDefault(); submitCreateFolder();}"></div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal('createFolderModalOverlay')">Cancel</button>
      <button class="btn btn-orange" id="cfConfirmBtn" onclick="submitCreateFolder()">Create</button>
    </div>
  </div>
</div>

<!-- ---------------- BULK UPLOAD MODAL (users + masters) ---------------- -->
<div class="modal-overlay" id="bulkModalOverlay">
  <div class="modal" style="max-width:880px;">
    <div class="modal-head"><h3 id="bkTitle">Bulk Upload</h3><button class="modal-close" onclick="closeBulkUpload()">&times;</button></div>
    <div class="modal-body">
      <div class="auth-hint" style="margin:0 0 12px;" id="bkHelp"></div>
      <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:12px;">
        <button type="button" class="btn btn-ghost btn-sm" onclick="downloadBulkTemplate()">&#11015; Download template (Excel)</button>
        <button type="button" class="btn btn-outline-orange btn-sm" onclick="document.getElementById('bkFile').click()">Choose Excel / CSV file&hellip;</button>
        <input type="file" id="bkFile" accept=".xlsx,.xls,.csv" hidden onchange="onBulkFileChosen(this)">
        <span class="fm-muted" style="font-size:12.5px;" id="bkFileName"></span>
      </div>
      <div id="bkSummary" style="font-size:13.5px; margin-bottom:8px;"></div>
      <div id="bkTableWrap" class="hidden" style="max-height:340px; overflow:auto; border:1px solid var(--border); border-radius:8px;">
        <table class="multi-up-table"><thead id="bkHead"></thead><tbody id="bkBody"></tbody></table>
      </div>
      <div class="progress-wrap" id="bkProgWrap"><div class="progress-bar" id="bkProgBar"></div></div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeBulkUpload()">Close</button>
      <button class="btn btn-teal" id="bkImportBtn" disabled onclick="runBulkImport()">Import</button>
    </div>
  </div>
</div>

<!-- ---------------- MOVE ROOT FOLDER INTO PROJECT MODAL ---------------- -->
<div class="modal-overlay" id="moveRootModalOverlay">
  <div class="modal">
    <div class="modal-head"><h3>Move into a Project</h3><button class="modal-close" onclick="closeModal('moveRootModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <div class="auth-hint" style="margin:0 0 12px;" id="mrInfo"></div>
      <div class="field"><label>Project folder</label><select id="mrTarget"></select></div>
      <div class="fm-muted" style="font-size:12.5px;">The folder keeps its name, subfolders, files, permissions and reviewers/approvers. It just sits inside the project folder from now on. Links to its documents keep working.</div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal('moveRootModalOverlay')">Cancel</button>
      <button class="btn btn-orange" id="mrConfirmBtn" onclick="submitMoveRoot()">Move</button>
    </div>
  </div>
</div>

<!-- ---------------- FOLDER PROPERTIES MODAL ---------------- -->
<div class="modal-overlay" id="folderPropsModalOverlay">
  <div class="modal wide">
    <div class="modal-head"><h3>Folder Properties</h3><button class="modal-close" onclick="closeModal('folderPropsModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <div class="perm-head"><span id="fpPath"></span></div>
      <div class="detail-meta-grid">
        <div><span>Folder Number</span><b id="fpFolderNo"></b></div>
        <div><span>Created</span><span id="fpCreated" style="display:inline; text-transform:none; letter-spacing:0; font-size:13px; color:var(--text);"></span></div>
      </div>
      <div class="field"><label>Folder name</label><input type="text" id="fpName" maxlength="80"><div class="auth-hint" style="margin-top:5px;" id="fpNameNote"></div></div>
      <div class="field"><label>Description</label><textarea id="fpDescription" rows="2" placeholder="What belongs in this folder&hellip;"></textarea></div>
      <div class="form-section-title" style="margin-top:16px;">Reviewers <span class="fm-muted" style="text-transform:none; letter-spacing:0;">&mdash; review first; all must approve</span></div>
      <div class="dual-listbox" style="margin-bottom:16px;">
        <div class="dual-listbox-col"><label>List of Users</label><select id="fpRevAvail" multiple></select></div>
        <div class="dual-listbox-buttons">
          <button type="button" class="orange" onclick="moveDualListbox('fpRevAvail','fpRevSel')">&gt;</button>
          <button type="button" class="orange" onclick="moveDualListbox('fpRevSel','fpRevAvail')">&lt;</button>
        </div>
        <div class="dual-listbox-col"><label>Selected Reviewers</label><select id="fpRevSel" multiple></select></div>
      </div>
      <div class="form-section-title">Approvers <span class="fm-muted" style="text-transform:none; letter-spacing:0;">&mdash; approve after review; all must approve, then the file is published</span></div>
      <div class="dual-listbox">
        <div class="dual-listbox-col"><label>List of Users</label><select id="fpAppAvail" multiple></select></div>
        <div class="dual-listbox-buttons">
          <button type="button" class="orange" onclick="moveDualListbox('fpAppAvail','fpAppSel')">&gt;</button>
          <button type="button" class="orange" onclick="moveDualListbox('fpAppSel','fpAppAvail')">&lt;</button>
        </div>
        <div class="dual-listbox-col"><label>Selected Approvers</label><select id="fpAppSel" multiple></select></div>
      </div>
      <div class="auth-hint" id="fpInheritNote"></div>
      <div class="auth-hint">Subfolders without their own reviewers/approvers inherit these. Files already in review keep the approvers they started with.</div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal('folderPropsModalOverlay')">Close</button>
      <button class="btn btn-orange" onclick="submitFolderProps()">Submit</button>
    </div>
  </div>
</div>

<!-- ---------------- FOLDER PERMISSIONS MODAL ---------------- -->
<div class="modal-overlay" id="folderPermModalOverlay">
  <div class="modal wide">
    <div class="modal-head"><h3>User Permissions</h3><button class="modal-close" onclick="closeModal('folderPermModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <div class="perm-head"><svg class="fm-ficon" viewBox="0 0 24 18" aria-hidden="true"><path d="M1 3a2 2 0 0 1 2-2h6l2 2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="#4A7CC2"/></svg><span id="fpmPath"></span></div>
      <div class="field" style="max-width:300px;"><label>Entity</label>
        <select id="fpmEntity" onchange="onPermEntityChange()">
          <option value="user">User</option>
          <option value="role">Role</option>
          <option value="department">Department</option>
        </select>
      </div>
      <div class="dual-listbox">
        <div class="dual-listbox-col"><label>List of Entities</label><select id="fpmAvail" multiple style="min-height:190px;"></select></div>
        <div class="dual-listbox-buttons">
          <button type="button" class="orange" onclick="movePermEntities('add')">&gt;</button>
          <button type="button" class="orange" onclick="movePermEntities('remove')">&lt;</button>
        </div>
        <div class="dual-listbox-col"><label>Selected Entities</label><select id="fpmSel" multiple style="min-height:190px;"></select></div>
      </div>
      <div class="auth-hint" id="fpmSummary"></div>
      <label class="check-row" style="margin-top:12px;"><input type="checkbox" id="fpmApplySub"> Permission applicable to subfolder(s)</label>
    </div>
    <div class="modal-foot" style="justify-content:center;">
      <button class="btn btn-orange" onclick="submitFolderPerm()">Submit</button>
      <button class="btn btn-ghost" onclick="closeModal('folderPermModalOverlay')">Close</button>
    </div>
  </div>
</div>

<!-- ---------------- ADVANCED SEARCH MODAL ---------------- -->
<div class="modal-overlay" id="advSearchModalOverlay">
  <div class="modal wide">
    <div class="modal-head"><h3>Advanced Search</h3><button class="modal-close" onclick="closeModal('advSearchModalOverlay')">&times;</button></div>
    <div class="modal-body">
      <div class="upload-grid" style="max-width:none;">
        <div class="field full"><label>Keyword</label><input type="text" id="asKeyword" placeholder="Drawing no., title, file name&hellip;" onkeydown="if(event.key==='Enter'){event.preventDefault(); submitAdvancedSearch();}"></div>
        <div class="field"><label>Folder</label><select id="asFolder"></select></div>
        <div class="field" style="display:flex; align-items:flex-end;"><label class="check-row" style="margin:0 0 10px;"><input type="checkbox" id="asIncludeSub" checked> Include subfolders</label></div>
        <div class="field"><label>Project</label><select id="asProject"></select></div>
        <div class="field"><label>Department</label><select id="asDepartment"></select></div>
        <div class="field"><label>Document Category</label><select id="asCategory"></select></div>
        <div class="field"><label>Status</label><select id="asStatus"></select></div>
        <div class="field"><label>Uploaded By</label><select id="asUploadedBy"></select></div>
        <div class="field"></div>
        <div class="field"><label>Uploaded From</label><input type="date" id="asFrom"></div>
        <div class="field"><label>Uploaded To</label><input type="date" id="asTo"></div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal('advSearchModalOverlay')">Cancel</button>
      <button class="btn btn-orange" onclick="submitAdvancedSearch()">Search</button>
    </div>
  </div>
</div>

<!-- ---------------- UPLOAD MODAL (opened from a folder's Upload button) ---------------- -->
<div class="modal-overlay" id="uploadModalOverlay">
  <div class="modal wide">
    <div class="modal-head"><h3>Upload</h3><button class="modal-close" onclick="closeUploadModal()">&times;</button></div>
    <div class="modal-body">
      <div class="perm-head"><svg class="fm-ficon" viewBox="0 0 24 18" aria-hidden="true"><path d="M1 3a2 2 0 0 1 2-2h6l2 2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="#4A7CC2"/></svg><span id="uploadFolderPath"></span></div>
      <div class="auth-hint" style="margin:-6px 0 14px;" id="uploadSub">If this folder has reviewers/approvers (folder Properties) they review the file; otherwise the Document Category workflow applies.</div>
        <form id="uploadForm" onsubmit="return handleUpload(event)">
        <div class="upload-grid">
          <div class="field full">
            <label>File(s)</label>
            <label class="dropzone" id="dropzone" for="fileInput">
              <div id="dzText"><strong>Click to choose one or more files</strong> or drag and drop &mdash; PDF, DWG, image, or Office file</div>
              <div id="filePillWrap"></div>
            </label>
            <input type="file" id="fileInput" class="hidden" multiple>
          </div>
          <select id="fFolder" class="hidden" onchange="onUploadFolderChange()"><option value="">Select folder&hellip;</option></select>
          <div class="field"><label>Project</label>
            <select id="fProject" required onchange="onUploadProjectChange()">
              <option value="">Select project&hellip;</option>
            </select>
          </div>
          <div class="field"><label>Department</label>
            <select id="fDepartment" required>
              <option value="">Select department&hellip;</option>
            </select>
          </div>
          <div class="field"><label>Document Category</label>
            <select id="fCategory" required onchange="updateUploadWorkflowHint()">
              <option value="">Select document category&hellip;</option>
            </select>
            <div class="auth-hint" id="uploadWorkflowHint" style="margin-top:6px;"></div>
          </div>
          <div class="field single-only"><label>Drawing / Document No.</label><input type="text" id="fDrawingNo" placeholder="e.g., STR-FDN-003" required></div>
          <div class="field"><label>Revision</label><input type="text" id="fRevision" placeholder="e.g., Rev-A" required></div>
          <div class="field full single-only"><label>Title</label><input type="text" id="fTitle" placeholder="e.g., Foundation Plan &ndash; Tower B" required></div>
          <div class="field full hidden" id="multiFilesWrap">
            <label>Files to upload <span class="fm-muted" style="font-weight:400;">&mdash; each becomes its own document with its own approval. Drawing No. and Title come from the file name; edit them if needed.</span></label>
            <div style="max-height:260px; overflow:auto; border:1px solid var(--border); border-radius:8px;">
              <table class="multi-up-table"><thead><tr><th style="width:34px;">#</th><th>File</th><th style="width:170px;">Drawing / Doc No.</th><th>Title</th><th style="width:90px;">Status</th><th style="width:30px;"></th></tr></thead><tbody id="multiFilesBody"></tbody></table>
            </div>
          </div>
          <div class="progress-wrap" id="progressWrap"><div class="progress-bar" id="progressBar"></div></div>
          <div class="full" style="display:flex; gap:10px; margin-top:4px;">
            <button class="btn btn-orange" type="submit" id="uploadBtn">Upload &amp; Submit for Review</button>
            <button class="btn btn-ghost" type="button" onclick="closeUploadModal()">Cancel</button>
          </div>
        </div>
      </form>
    </div>
  </div>
</div>

<div class="toast-wrap" id="toastWrap"></div>

<script>
/* ============================================================
   FIREBASE CONFIG
   Replace with your own project's config from the Firebase console
   (Project Settings → General → Your apps → SDK setup and configuration).
============================================================ */
const firebaseConfig = {
  apiKey: "AIzaSyCUFE4sDy6SwWZrqgRabvQCwhGacuLTuLY",
  authDomain: "mp-dms-7b4d0.firebaseapp.com",
  projectId: "mp-dms-7b4d0",
  storageBucket: "mp-dms-7b4d0.firebasestorage.app",
  messagingSenderId: "322903766127",
  appId: "1:322903766127:web:7c8b4c50fbbdb24638099a",
  measurementId: "G-GF7L33PPNW"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

/* ============================================================
   WORKFLOW TEMPLATE
   Workflows are now per-Document-Category: each Workflow Config (Admin →
   Workflow Configuration) has its own name, an assigned Document Category
   (or blank for "Default — applies to any category without its own
   workflow"), and its own set of Stage/Role/From-To Status mappings.
   resolveWorkflowForCategory() (in app-workflow.js) looks up the right one
   at upload time. STATUS_LABELS is still live global config, loaded from
   Firestore by listenStatusLabels() in app-workflow.js.
============================================================ */
const DEFAULT_ROLE_LABELS = {
  project_engineer:'Project Engineer', architect:'Architect', site_engineer:'Site Engineer',
  planning_engineer:'Planning Engineer', qa_manager:'QA Manager',
  project_manager:'Project Manager', management:'Management', admin:'Admin'
};
// The non-admin subset, used to seed the roleMasters collection (Manage
// Roles) — "admin" is intentionally excluded, since it's a hardcoded,
// built-in role the security rules key off directly, not a Firestore doc.
const DEFAULT_ROLES = {
  project_engineer:'Project Engineer', architect:'Architect', site_engineer:'Site Engineer',
  planning_engineer:'Planning Engineer', qa_manager:'QA Manager',
  project_manager:'Project Manager', management:'Management'
};
// Seed steps for the "Load starter workflow" button — used to create a
// Default workflow config (category blank) plus these steps under it.
const DEFAULT_WORKFLOW_STEPS = [
  { label:'Planning Review',     role:'planning_engineer', fromStatus:'pending_review',   toStatus:'pending_approval' },
  { label:'QA Review',           role:'qa_manager',         fromStatus:'pending_review',   toStatus:'pending_approval' },
  { label:'Management Approval', role:'management',         fromStatus:'pending_approval', toStatus:'approved' }
];
const DEFAULT_STATUS_LABELS = {
  pending_review:'Pending Review', pending_approval:'Pending Approval',
  approved:'Approved', published:'Published', rejected:'Rejected', superseded:'Replaced by newer version'
};
let ROLE_LABELS = { ...DEFAULT_ROLE_LABELS };

// Pages an Admin can restrict per-role under Page Access. Admin-only
// sections (Manage Users, Master Data, Configuration) aren't part of this —
// those are already gated by the existing admin-role check.
// group 'page' = sidebar pages; group 'action' = things a user may do inside folders they can open.
// userOnly items are granted per user only (off unless ticked in User Access), because the
// Firestore rules check them against userPageAccess.
const PAGE_ACCESS_ITEMS = [
  { key: 'filesView', label: 'Files', group: 'page' },
  { key: 'fmReportsView', label: 'Reports', group: 'page' },
  { key: 'alertsView', label: 'Alerts', group: 'page' },
  { key: 'importDocsView', label: 'Import Old Documents', hint: 'publishes old files straight away, without review/approval (off unless ticked)', group: 'page', userOnly: true },
  { key: 'uploadView', label: 'Upload documents', hint: 'the + Upload button in folders they can open', group: 'action' },
  { key: 'createFolder', label: 'Create subfolders', hint: 'New Subfolder inside folders they can open (never at the top level)', group: 'action', userOnly: true }
];
let STATUS_LABELS = { ...DEFAULT_STATUS_LABELS };

function freshSteps(resolvedSteps){
  return resolvedSteps.map(s => ({...s, decision:'pending', decidedBy:null, decidedByName:null, decidedAt:null, remarks:null}));
}

/* ============================================================
   STATE
============================================================ */
// NOTE: allDocsSnapshot, pendingDecision, and resubFile are declared in
// app-workflow.js (they belong to logic that lives there). Declaring them
// here too would throw a duplicate-declaration SyntaxError, since this
// inline block and app-workflow.js share one global scope.
let currentUser = null;      // {uid, name, email, role (primary — 'admin' or a role id), roles (additional role ids, non-admin), department}
let selectedFile = null;
let activeDocId = null;      // doc currently open in detail modal

/* ============================================================
   AUTH
============================================================ */
function showAuthError(msg){ const e=document.getElementById('authError'); e.textContent=msg; e.style.display='block'; }
function hideAuthError(){ document.getElementById('authError').style.display='none'; }

function handleLogin(ev){
  ev.preventDefault();
  hideAuthError();
  document.getElementById('authInfo').style.display = 'none';
  const email = document.getElementById('loginEmail').value.trim();
  const pw = document.getElementById('loginPassword').value;
  const btn = document.getElementById('loginBtn');
  btn.disabled = true; btn.textContent = 'Signing in…';
  auth.signInWithEmailAndPassword(email, pw)
    .catch(err => { showAuthError(friendlyAuthError(err)); })
    .finally(() => { btn.disabled=false; btn.textContent='Sign In'; });
  return false;
}

function togglePasswordView(){
  const inp = document.getElementById('loginPassword'), btn = document.getElementById('pwToggle');
  const show = inp.type === 'password';
  inp.type = show ? 'text' : 'password';
  btn.textContent = show ? 'Hide' : 'Show';
  btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
}
function showAuthInfo(msg){ const el = document.getElementById('authInfo'); el.textContent = msg; el.style.display = 'block'; }
function sendLoginPasswordReset(){
  hideAuthError();
  document.getElementById('authInfo').style.display = 'none';
  const email = document.getElementById('loginEmail').value.trim();
  if(!email){ showAuthError('Type your email address above first, then click "Forgot password?".'); document.getElementById('loginEmail').focus(); return; }
  auth.sendPasswordResetEmail(email)
    .then(() => showAuthInfo(`If ${email} has an account, a password-reset link has been sent to it. Check your inbox (and spam).`))
    .catch(err => err.code === 'auth/user-not-found'
      ? showAuthInfo(`If ${email} has an account, a password-reset link has been sent to it. Check your inbox (and spam).`)
      : showAuthError(friendlyAuthError(err)));
}
(function(){ const y = document.getElementById('loginYear'); if(y) y.textContent = new Date().getFullYear(); })();

function friendlyAuthError(err){
  const map = {
    'auth/email-already-in-use':'That email is already registered — try signing in instead.',
    'auth/invalid-email':'That email address looks invalid.',
    'auth/weak-password':'Password should be at least 6 characters.',
    'auth/wrong-password':'Incorrect password.',
    'auth/user-not-found':'No account found with that email.',
    'auth/invalid-credential':'Incorrect email or password.'
  };
  return map[err.code] || err.message;
}

function handleLogout(){
  // A full reload on logout, rather than staying on the same page, avoids a
  // Firestore SDK edge case where its connection can get stuck after an
  // auth credential change mid-session. Every fresh page load has connected
  // reliably in testing; only same-session re-auth has been flaky.
  auth.signOut().finally(() => { window.location.reload(); });
}

auth.onAuthStateChanged(user => {
  if(user){
    loadUserProfile(user.uid).then(snap => {
      if(!snap.exists){
        showAuthError('Your account has no profile yet — ask an Admin to create one for you under Manage Users.');
        auth.signOut();
        return;
      }
      const d = snap.data();
      if(d.enabled === false){
        showAuthError('Your account has been disabled. Contact an Admin if this is unexpected.');
        auth.signOut();
        return;
      }
      currentUser = { uid:user.uid, email:user.email, name:d.name, role:d.role, roles:d.roles || [], department:d.department };
      enterApp();
    }).catch(err => {
      console.error('Failed to load user profile:', err);
      showAuthError('Could not reach the database (' + err.message + '). Check your connection, confirm the Firestore rules are published, and try again.');
      auth.signOut();
    });
  } else {
    currentUser = null;
    if(typeof stopSessionListeners === 'function') stopSessionListeners();
    document.getElementById('appShell').classList.remove('active');
    document.getElementById('loginScreen').style.display = 'flex';
    history.replaceState(null, '', location.pathname + location.search);
  }
});

function enterApp(){
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('appShell').classList.add('active');
  document.getElementById('userAvatar').textContent = initials(currentUser.name);
  document.getElementById('userName').textContent = currentUser.name;
  document.getElementById('userRole').textContent = ROLE_LABELS[currentUser.role] || currentUser.role;
  if(currentUser.role === 'admin'){
    document.getElementById('adminNavGroup').classList.remove('hidden');
    document.getElementById('adminUsersNavBtn').classList.remove('hidden');
    document.querySelectorAll('.admin-master-nav').forEach(b => b.classList.remove('hidden'));
  }
  if(typeof applyPageAccessToNav === 'function') applyPageAccessToNav(); // permissive default until listenPageAccess's live data arrives
  if(typeof startListeners === 'function'){
    startListeners();
  } else {
    console.error('startListeners is not defined — app-workflow.js failed to load.');
    alert('app-workflow.js failed to load, so the app can only show your login. Check that app-workflow.js and app-files.js were uploaded in the same folder as index.html (exact filenames, lowercase), then hard-refresh (Ctrl+Shift+R).');
  }
  routeTo(history.state, location.hash, true); // open whatever the address points to (folder, document, page)
}
function initials(name){
  return (name||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
}

// A one-shot .get() can throw "client is offline" while Firestore's
// connection is still settling, even when the connection is fine moments
// later (confirmed in Network tab as normal 200s). onSnapshot is built to
// tolerate that — it waits and delivers data once available instead of
// throwing, so we use it for this one-time read too, then immediately
// unsubscribe once we have the first result.
function loadUserProfile(uid){
  return new Promise((resolve, reject) => {
    let settled = false;
    const timeoutId = setTimeout(() => {
      if(!settled){
        settled = true;
        unsub();
        reject(new Error('Timed out waiting for Firestore after 20 seconds.'));
      }
    }, 20000);
    const unsub = db.collection('users').doc(uid).onSnapshot(
      snap => {
        if(settled) return;
        settled = true;
        clearTimeout(timeoutId);
        unsub();
        resolve(snap);
      },
      err => {
        if(settled) return;
        settled = true;
        clearTimeout(timeoutId);
        reject(err);
      }
    );
  });
}

/* ============================================================
   NAVIGATION
   Uses the History API so the browser's Back/Forward buttons move between
   views inside the app instead of leaving it entirely — a plain SPA with
   no routing has nothing for Back to return to, so it falls through to
   whatever page the browser had open before this one.
============================================================ */
function switchView(viewId, opts){
  opts = opts || {};
  if(!opts.skipAccessCheck && typeof canAccessPage === 'function' && !canAccessPage(viewId)){
    toast("You don't have access to that page.", 'err');
    const fallback = PAGE_ACCESS_ITEMS.find(i => document.getElementById(i.key) && canAccessPage(i.key));
    viewId = fallback ? fallback.key : 'filesView';
  }
  const target = document.getElementById(viewId);
  if(!target) return;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  target.classList.add('active');
  const hostId = target.dataset.host || (SUBVIEW_GROUPS[viewId] ? viewId : null);
  if(target.dataset.host) document.getElementById(target.dataset.host).classList.add('active');
  if(hostId) syncSubViewPicker(hostId, target.dataset.host ? viewId : '');
  const navId = viewId === 'docDetailView' ? 'filesView' : viewId;
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === navId || (!!hostId && b.dataset.view === hostId)));
  document.getElementById('notifPanel').classList.remove('active');
  if(viewId === 'userAccessView' && typeof populateUaUserSelect === 'function') populateUaUserSelect();
  if(viewId === 'workflowConfigView' && typeof renderWorkflowConfigView === 'function') renderWorkflowConfigView();
  if(typeof onFmViewShown === 'function') onFmViewShown(viewId);
  if(!opts.skipHistory) navPush({ view: viewId }, '#' + viewId, !!opts.replace);
}

/* ---------- Browser Back / Forward ----------
   Every place has its own address, so Back/Forward, refresh and links work:
     #filesView (dashboard)  #folder=<id>  #alldocs  #search  #doc=<id>  #<pageId>
   navPush adds a history entry (or replaces the current one). */
function navPush(state, hash, replace){
  if(replace || location.hash === hash) history.replaceState(state, '', hash);
  else history.pushState(state, '', hash);
}
function routeTo(state, hash, initial){
  const h = String(hash || '').replace(/^#/, '');
  const st = state || {};
  const mode = initial ? 'replace' : 'none';
  const docId = st.doc || (h.startsWith('doc=') ? decodeURIComponent(h.slice(4)) : null);
  if(docId){ openDocumentDetail(docId, { history: mode, direct: initial || !!st.direct }); return; }
  const folderId = st.folder || (h.startsWith('folder=') ? decodeURIComponent(h.slice(7)) : null);
  if(folderId){ openFmFolder(folderId, { history: mode }); return; }
  if(h === 'alldocs'){ openFmAllDocs({ history: mode }); return; }
  if(h === 'search' && st.crit){ runFmSearch(st.crit, st.label, { history: mode }); return; }
  if(!h || h === 'filesView' || h === 'search' || !document.getElementById(h) || h === 'docDetailView'){ openFmDashboard({ history: mode }); return; }
  switchView(h, { skipHistory: !initial, replace: initial });
}

/* ---------- Masters / Configurations: one page each, pick from a dropdown ----------
   The individual admin pages are moved inside their host page at load, so each
   keeps all its own behaviour; the dropdown just chooses which one is shown. */
const SUBVIEW_GROUPS = {
  mastersView: { picker: 'mastersPicker', host: 'mastersHost', empty: 'mastersEmpty', items: [
    { group: null, list: [
      ['projectsMasterView', 'Project Master'],
      ['departmentsMasterView', 'Department Master'],
      ['categoriesMasterView', 'Document Category Master'],
      ['rolesMasterView', 'Role Master']
    ]}
  ]},
  configView: { tabs: 'configTabs', pills: 'configPills', host: 'configHost', empty: 'configEmpty', items: [
    { group: 'Workflow & Access', list: [
      ['workflowConfigView', 'Workflow Configuration'],
      ['statusConfigView', 'Status Labels'],
      ['userAccessView', 'User Access']
    ]},
    { group: 'File Manager', list: [
      ['rootFolderView', 'Root Folder'],
      ['setParamView', 'Set Parameter'],
      ['emailConfigView', 'Email Configuration'],
      ['moveFilesView', 'Move File Location'],
      ['transferRightsView', 'Transfer Rights']
    ]}
  ]}
};
// Configurations uses tabs (one sub-page per group, its pages as buttons); Masters uses a dropdown.
const subViewTab = {}; // hostId -> index of the open tab
(function initSubViews(){
  Object.entries(SUBVIEW_GROUPS).forEach(([hostId, g]) => {
    const host = document.getElementById(g.host);
    const opt = ([id, label]) => `<option value="${id}">${label}</option>`;
    if(g.tabs){
      subViewTab[hostId] = 0;
      document.getElementById(g.tabs).innerHTML = g.items.map((sec, i) =>
        `<button type="button" class="cfg-tab" data-tab="${i}" onclick="openSubViewTab('${hostId}', ${i})">${sec.group}</button>`).join('');
    } else {
      document.getElementById(g.picker).innerHTML = '<option value="">[Select One]</option>' +
        g.items.map(sec => sec.group ? `<optgroup label="${sec.group}">${sec.list.map(opt).join('')}</optgroup>` : sec.list.map(opt).join('')).join('');
    }
    g.items.forEach(sec => sec.list.forEach(([id]) => {
      const el = document.getElementById(id);
      if(el){ el.dataset.host = hostId; host.appendChild(el); }
    }));
  });
})();
function goSubView(hostId){
  const id = document.getElementById(SUBVIEW_GROUPS[hostId].picker).value;
  if(id) switchView(id); else switchView(hostId);
}
function openSubViewTab(hostId, i){
  subViewTab[hostId] = i;
  const first = SUBVIEW_GROUPS[hostId].items[i].list[0];
  switchView(first[0]); // a sub-page opens on its first page
}
function syncSubViewPicker(hostId, subId){
  const g = SUBVIEW_GROUPS[hostId];
  document.getElementById(g.empty).classList.toggle('hidden', !!subId);
  if(!g.tabs){ document.getElementById(g.picker).value = subId || ''; return; }
  const found = g.items.findIndex(sec => sec.list.some(([id]) => id === subId));
  if(found >= 0) subViewTab[hostId] = found;
  const tab = subViewTab[hostId] || 0;
  document.querySelectorAll(`#${g.tabs} .cfg-tab`).forEach(b => b.classList.toggle('active', +b.dataset.tab === tab));
  document.getElementById(g.pills).innerHTML = g.items[tab].list.map(([id, label]) =>
    `<button type="button" class="cfg-pill${id === subId ? ' active' : ''}" onclick="switchView('${id}')">${label}</button>`).join('');
}

window.addEventListener('popstate', e => {
  if(!document.getElementById('appShell').classList.contains('active')) return; // not logged in yet
  document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active')); // Back closes any open dialog
  routeTo(e.state, location.hash, false);
});

/* ============================================================
   TOASTS
============================================================ */
function toast(msg, type){
  const wrap = document.getElementById('toastWrap');
  const el = document.createElement('div');
  el.className = 'toast' + (type ? ' '+type : '');
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

/* ============================================================
   MODALS
============================================================ */
function openModal(id){
  const el = document.getElementById(id);
  if(!el) return;
  el.classList.add('active');
  // Intercept backdrop click — protected modals validate before closing,
  // others close normally.
  el._backdropHandler = function(e){
    if(e.target !== el) return;
    if(el.dataset.protected === 'true'){
      // Highlight any unfilled required fields instead of closing
      const missing = el.querySelectorAll('input[required], select[required]');
      let anyEmpty = false;
      missing.forEach(inp => {
        if(!inp.value.trim()){
          inp.style.borderColor = 'var(--red)';
          inp.addEventListener('input', () => inp.style.borderColor = '', { once: true });
          anyEmpty = true;
        }
      });
      if(anyEmpty){ toast('Please fill in all required fields before closing.', 'err'); return; }
    }
    closeModal(id);
  };
  el.addEventListener('click', el._backdropHandler);
}
function closeModal(id){
  const el = document.getElementById(id);
  if(!el) return;
  el.classList.remove('active');
  if(el._backdropHandler){ el.removeEventListener('click', el._backdropHandler); delete el._backdropHandler; }
}
// Validated close for Create User — warns if mandatory fields are filled
// but lets the user deliberately cancel with a confirm if they want to discard
function closeCreateUserModal(){
  const name = document.getElementById('newUserName').value.trim();
  const email = document.getElementById('newUserEmail').value.trim();
  const password = document.getElementById('newUserPassword').value;
  const hasData = name || email || password;
  if(hasData && !confirm('You have unsaved information. Are you sure you want to cancel?')) return;
  closeModal('createUserModalOverlay');
}
// Clicking outside a pop-up no longer closes it (so typed data isn't lost).
// The box gives a small nudge instead; close with ×, Cancel or the Esc key.
document.querySelectorAll('.modal-overlay').forEach(ov => {
  ov.addEventListener('click', e => {
    if(e.target!==ov) return;
    const box = ov.querySelector('.modal'); if(!box) return;
    box.classList.remove('nudge'); void box.offsetWidth; box.classList.add('nudge');
  });
});
document.addEventListener('keydown', e => {
  if(e.key!=='Escape') return;
  const open = [...document.querySelectorAll('.modal-overlay.active')];
  if(!open.length) return;
  const top = open[open.length-1];
  const x = top.querySelector('.modal-close');
  if(x) x.click(); else top.classList.remove('active'); // × runs any "unsaved changes" check
});

/* ============================================================
   UPLOAD
============================================================ */
const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('fileInput');
dropzone.addEventListener('dragover', e => { e.preventDefault(); dropzone.classList.add('drag'); });
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag'));
dropzone.addEventListener('drop', e => {
  e.preventDefault(); dropzone.classList.remove('drag');
  if(e.dataTransfer.files.length) addSelectedFiles(e.dataTransfer.files);
});
fileInput.addEventListener('change', e => { if(e.target.files.length) addSelectedFiles(e.target.files); e.target.value = ''; });
// One file = the normal form (Drawing No + Title fields). Several = a table, one row per file.
let selectedFiles = []; // { file, drawingNumber, title, state }
function fileDocNo(name){ const base = name.replace(/\.[^.]+$/, ''); return base.split(/\s+/)[0] || base; }
function fileTitle(name){ return name.replace(/\.[^.]+$/, ''); }
function addSelectedFiles(list){
  const files = [...list];
  if(selectedFiles.length === 0 && files.length === 1){ setSelectedFile(files[0]); return; }
  if(selectedFiles.length === 1 && selectedFiles[0].single){ // turning a single pick into a batch: keep what was typed
    const one = selectedFiles[0];
    one.drawingNumber = document.getElementById('fDrawingNo').value.trim() || fileDocNo(one.file.name);
    one.title = document.getElementById('fTitle').value.trim() || fileTitle(one.file.name);
    one.single = false;
  }
  files.forEach(file => {
    if(selectedFiles.some(x => x.file.name === file.name && x.file.size === file.size)) return; // same file twice
    selectedFiles.push({ file, drawingNumber: fileDocNo(file.name), title: fileTitle(file.name), state: '' });
  });
  renderSelectedFiles();
}
function setSelectedFile(file){
  selectedFiles = [{ file, single: true, drawingNumber: '', title: '', state: '' }];
  renderSelectedFiles();
}
function removeSelectedFile(i){ selectedFiles.splice(i, 1); if(selectedFiles.length === 1) selectedFiles[0].single = false; renderSelectedFiles(); }
function renderSelectedFiles(){
  const multi = selectedFiles.length > 1 || (selectedFiles.length === 1 && !selectedFiles[0].single);
  selectedFile = selectedFiles.length === 1 ? selectedFiles[0].file : null; // kept for older code paths
  document.querySelectorAll('#uploadForm .single-only').forEach(el => {
    el.classList.toggle('hidden', multi);
    el.querySelectorAll('input').forEach(inp => inp.required = !multi);
  });
  document.getElementById('multiFilesWrap').classList.toggle('hidden', !multi);
  document.getElementById('dzText').classList.toggle('hidden', !!selectedFiles.length);
  const total = selectedFiles.reduce((a, x) => a + x.file.size, 0);
  document.getElementById('filePillWrap').innerHTML = !selectedFiles.length ? '' : (multi
    ? `<div class="filepill">&#128206; ${selectedFiles.length} files <span style="opacity:.7;">(${(total/1048576).toFixed(1)} MB)</span></div><div style="margin-top:6px; font-size:11.5px;">Click or drop to add more files</div>`
    : `<div class="filepill">&#128206; ${escapeHtml(selectedFiles[0].file.name)} <span style="opacity:.7;">(${(selectedFiles[0].file.size/1024).toFixed(0)} KB)</span></div><div style="margin-top:6px; font-size:11.5px;">Click or drop to choose a different file, or add more to upload several at once</div>`);
  if(multi) document.getElementById('multiFilesBody').innerHTML = selectedFiles.map((x, i) => {
    const issue = validateUploadFile(x.file);
    return `<tr>
      <td>${i + 1}</td>
      <td style="word-break:break-all;">${escapeHtml(x.file.name)}<div class="fm-muted" style="font-size:11px;">${(x.file.size/1024).toFixed(0)} KB</div></td>
      <td><input type="text" value="${escapeHtml(x.drawingNumber)}" oninput="selectedFiles[${i}].drawingNumber=this.value"></td>
      <td><input type="text" value="${escapeHtml(x.title)}" oninput="selectedFiles[${i}].title=this.value"></td>
      <td id="mfSt${i}" style="font-size:11.5px;">${issue ? `<span style="color:var(--red);">${escapeHtml(issue.split('.')[0])}</span>` : (x.state || 'Ready')}</td>
      <td>${x.state ? '' : `<button type="button" class="icon-btn-sm" title="Remove" onclick="removeSelectedFile(${i})">&times;</button>`}</td>
    </tr>`;
  }).join('');
  const btn = document.getElementById('uploadBtn');
  if(btn && !btn.disabled) btn.textContent = multi ? `Upload ${selectedFiles.length} Files & Submit for Review` : 'Upload & Submit for Review';
}
function resetUploadForm(){
  selectedFile = null; selectedFiles = [];
  renderSelectedFiles();
  document.getElementById('progressWrap').style.display = 'none';
  document.getElementById('progressBar').style.width = '0%';
  const btn = document.getElementById('uploadBtn'); btn.disabled = false; btn.textContent = 'Upload & Submit for Review';
}
function closeDocSubmittedModal(){
  closeModal('docSubmittedModalOverlay');
  if(typeof fmLastUploadFolderId !== 'undefined' && fmLastUploadFolderId && typeof openFmFolder === 'function') openFmFolder(fmLastUploadFolderId);
  else if(typeof openFmAllDocs === 'function') openFmAllDocs();
}

function handleUpload(ev){
  ev.preventDefault();
  if(!selectedFiles.length){ toast('Please choose a file to upload.', 'err'); return false; }
  const multi = !(selectedFiles.length === 1 && selectedFiles[0].single);
  const shared = {
    folderId: document.getElementById('fFolder').value,
    project: document.getElementById('fProject').value,
    department: document.getElementById('fDepartment').value,
    category: document.getElementById('fCategory').value,
    revision: document.getElementById('fRevision').value.trim()
  };
  if(!shared.folderId){ toast('Please choose a folder.', 'err'); return false; }
  if(!canAccessFolder(shared.folderId)){ toast("You don't have access to that folder.", 'err'); return false; }
  const items = selectedFiles.map(x => ({
    ...x,
    drawingNumber: multi ? String(x.drawingNumber || '').trim() : document.getElementById('fDrawingNo').value.trim(),
    title: multi ? String(x.title || '').trim() : document.getElementById('fTitle').value.trim()
  }));
  for(const it of items){
    const issue = validateUploadFile(it.file);
    if(issue){ toast(`${it.file.name}: ${issue}`, 'err'); return false; }
    if(!it.drawingNumber || !it.title){ toast(`${it.file.name}: Drawing / Doc No. and Title are required.`, 'err'); return false; }
  }
  const resolved = resolveWorkflowForUpload(shared.folderId, shared.category);
  if(!resolved){ toast(getUploadWorkflowIssue(shared.folderId, shared.category), 'err'); return false; }
  const btn = document.getElementById('uploadBtn');
  btn.disabled = true; btn.textContent = multi ? `Uploading 0 of ${items.length}…` : 'Uploading…';
  document.getElementById('progressWrap').style.display = 'block';
  const done = [], failed = [];
  const totalBytes = items.reduce((a, x) => a + x.file.size, 0) || 1;
  const sent = items.map(() => 0);
  const setRow = (i, html) => { const el = document.getElementById('mfSt' + i); if(el) el.innerHTML = html; selectedFiles[i] && (selectedFiles[i].state = html); };
  (async () => {
    for(let i = 0; i < items.length; i++){
      setRow(i, '<span style="color:var(--gold, #B85A10); font-weight:600;">Uploading&hellip;</span>');
      try {
        await uploadOneDocument({ ...shared, drawingNumber: items[i].drawingNumber, title: items[i].title }, items[i].file, resolved, bytes => {
          sent[i] = bytes;
          document.getElementById('progressBar').style.width = (sent.reduce((a, b) => a + b, 0) / totalBytes * 100) + '%';
        });
        done.push(items[i]); setRow(i, '<span style="color:var(--teal, #12806A); font-weight:600;">&#10003; Sent</span>');
      } catch(err) {
        console.error('upload failed', items[i].file.name, err);
        failed.push({ ...items[i], err }); setRow(i, `<span style="color:var(--red);">Failed</span>`);
      }
      if(multi) btn.textContent = `Uploading ${i + 1} of ${items.length}…`;
    }
    btn.disabled = false;
    if(!done.length){
      toast('Upload failed: ' + (failed[0] && failed[0].err && failed[0].err.message || 'unknown error'), 'err');
      btn.textContent = multi ? `Upload ${items.length} Files & Submit for Review` : 'Upload & Submit for Review';
      return;
    }
    fmLastUploadFolderId = shared.folderId;
    if(failed.length){
      // keep only the failed ones in the dialog so they can be retried
      selectedFiles = failed.map(f => ({ file: f.file, drawingNumber: f.drawingNumber, title: f.title, state: '' }));
      renderSelectedFiles();
      document.getElementById('progressBar').style.width = '0%';
      toast(`${done.length} uploaded, ${failed.length} failed. The failed file(s) are still listed; click Upload to try again.`, 'err');
      return;
    }
    closeModal('uploadModalOverlay');
    document.getElementById('uploadForm').reset();
    resetUploadForm();
    if(typeof refreshCategoryLinks === 'function') refreshCategoryLinks();
    const wf = `${escapeHtml(resolved.configName)} (${resolved.steps.length} step${resolved.steps.length === 1 ? '' : 's'})`;
    document.getElementById('docSubmittedDetails').innerHTML = done.length === 1
      ? `<b>${escapeHtml(done[0].title)}</b><br>Folder: ${escapeHtml(folderPath(shared.folderId))}<br>Drawing No: ${escapeHtml(done[0].drawingNumber)}<br>Workflow: ${wf}`
      : `<b>${done.length} documents</b> submitted to ${escapeHtml(folderPath(shared.folderId))}<br>Workflow: ${wf}<ul style="margin:8px 0 0 18px; max-height:160px; overflow:auto;">${done.map(d => `<li>${escapeHtml(d.drawingNumber)} &mdash; ${escapeHtml(d.title)}</li>`).join('')}</ul>`;
    openModal('docSubmittedModalOverlay');
  })();
  return false;
}
// Uploads one file as a new document (version 1) and starts its workflow.
function uploadOneDocument(meta, file, resolved, onBytes){
  const initialStatus = resolved.initialStatus || 'pending_review';
  const docRef = db.collection('documents').doc();
  const versionRef = docRef.collection('versions').doc();
  const storagePath = `documents/${docRef.id}/${versionRef.id}/${file.name}`;
  const task = storage.ref(storagePath).put(file);
  task.on('state_changed', snap => onBytes && onBytes(snap.bytesTransferred));
  return task.then(() => {
    // Build the download URL from the path (getDownloadURL() can hang on some networks).
    const bucket = task.snapshot.ref.bucket;
    const downloadURL = `https://firebasestorage.googleapis.com/v0/b/${bucket}/o/${encodeURIComponent(storagePath)}?alt=media`;
    const now = firebase.firestore.FieldValue.serverTimestamp();
    const first = resolved.steps.filter(s => s.stage === 0);
    const batch = db.batch();
    batch.set(docRef, {
      title: meta.title, drawingNumber: meta.drawingNumber, project: meta.project,
      department: meta.department, category: meta.category, folderId: meta.folderId,
      currentFileName: file.name, currentFileURL: downloadURL, currentRevision: meta.revision,
      currentVersionNo: 1, currentVersionId: versionRef.id, status: initialStatus,
      createdBy: currentUser.uid, createdByName: currentUser.name, createdAt: now, updatedAt: now
    });
    batch.set(versionRef, {
      versionNo: 1, revision: meta.revision, fileName: file.name, fileURL: downloadURL, filePath: storagePath,
      uploadedBy: currentUser.uid, uploadedByName: currentUser.name, uploadedAt: now,
      status: initialStatus, currentStage: 0, steps: freshSteps(resolved.steps), workflowConfigName: resolved.configName,
      signedBy: null, signedAt: null, supersededBy: null,
      docTitle: meta.title, docDrawingNumber: meta.drawingNumber, docProject: meta.project, docId: docRef.id, docFolderId: meta.folderId
    });
    batch.set(versionRef.collection('history').doc(), {
      action: 'uploaded', actor: currentUser.uid, actorName: currentUser.name, timestamp: now, remarks: null,
      fromStatus: null, toStatus: initialStatus, allocatedTo: first.map(stepAssigneeLabel).join(', ')
    });
    return batch.commit().then(() => {
      notifyTask(first, `${meta.drawingNumber} — ${meta.title} needs your ${initialStatus === 'pending_approval' ? 'approval' : 'review'}.`, docRef.id);
      notifySubscribers(meta.folderId, `New file in ${folderPath(meta.folderId)}: ${meta.drawingNumber} — ${meta.title}`, docRef.id);
      return docRef.id;
    });
  });
}
</script>
<!-- APP_BUILD: bump this (and the same value at the top of both .js files) on every release.
     The ?v= makes browsers fetch the matching files instead of an old cached copy. -->
<script src="app-workflow.js?v=2026.12.11-2"></script>
<script src="app-files.js?v=2026.12.11-2"></script>
<script>
(function checkBuild(){
  var want = '2026.12.11-2';
  var wf = window.__BUILD_WORKFLOW, fl = window.__BUILD_FILES;
  if(wf === want && fl === want) return;
  // An old cached app-workflow.js / app-files.js was loaded: offer a clean reload instead of running mismatched code.
  var bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;background:#B85A10;color:#fff;padding:12px 18px;font:600 14px Inter,system-ui,sans-serif;display:flex;gap:14px;align-items:center;justify-content:center;';
  bar.innerHTML = 'A newer version of MP DMS is available &mdash; some files are still the old cached copy. <button style="background:#fff;color:#B85A10;border:0;border-radius:6px;padding:7px 14px;font-weight:700;cursor:pointer;">Reload now</button>';
  bar.querySelector('button').onclick = function(){ location.href = location.pathname + '?r=' + Date.now() + location.hash; };
  document.body.appendChild(bar);
  console.warn('MP DMS build mismatch: page', want, 'app-workflow.js', wf, 'app-files.js', fl);
})();
</script>
<script>
/* ================= THEME v2: sliding pills, icons, dark mode ================= */
(function(){
  const reduce = false; // always animate (Windows 'Animation effects: off' would otherwise make the pill jump)
  const LEAD_MS = 520, TRAIL_MS = 820; // leading edge / trailing edge durations
  const easeOut = t => 1 - Math.pow(1 - t, 3);                                   // power3.out
  const easeIO  = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; // power3.inOut
  // A pill behind the active item. The edge moving in the travel direction leads
  // (fast, power3.out); the opposite edge trails (slower, power3.inOut) — so it stretches, then settles.
  function SlidePill(box, itemSel, activeSel){
    box.classList.add('has-slide-pill');
    if(getComputedStyle(box).position === 'static') box.style.position = 'relative';
    const el = document.createElement('div'); el.className = 'slide-pill'; box.prepend(el);
    let cur = null, raf = 0;
    const paint = r => { el.style.transform = `translate(${r.l}px, ${r.t}px)`; el.style.width = (r.r - r.l) + 'px'; el.style.height = (r.b - r.t) + 'px'; };
    function target(){
      const a = box.querySelector(activeSel);
      if(!a || a.offsetParent === null) return null;
      const br = box.getBoundingClientRect(), ar = a.getBoundingClientRect();
      const l = ar.left - br.left + box.scrollLeft - box.clientLeft, t = ar.top - br.top + box.scrollTop - box.clientTop;
      return { l, t, r: l + ar.width, b: t + ar.height };
    }
    function update(instant){
      if(!box.contains(el)){ box.prepend(el); instant = true; } // the row was re-rendered: put the pill back
      const to = target();
      if(!to){ if(el.classList.contains('on')) el.classList.remove('on'); cur = null; return; }
      if(!el.classList.contains('on')) el.classList.add('on');
      if(!cur || instant || reduce){ cancelAnimationFrame(raf); cur = to; paint(cur); return; }
      if(['l','t','r','b'].every(k => Math.abs(cur[k] - to[k]) < .5)) return;
      const from = { ...cur }, start = performance.now();
      const fwd = (to.t - from.t) + (to.l - from.l) > 0;          // moving down / right?
      const lead = fwd ? ['r','b'] : ['l','t'], trail = fwd ? ['l','t'] : ['r','b'];
      cancelAnimationFrame(raf);
      (function step(now){
        const e = now - start;
        const pl = easeOut(Math.min(1, e / LEAD_MS)), pt = easeIO(Math.min(1, e / TRAIL_MS));
        lead.forEach(k => cur[k] = from[k] + (to[k] - from[k]) * pl);
        trail.forEach(k => cur[k] = from[k] + (to[k] - from[k]) * pt);
        paint(cur);
        if(e < TRAIL_MS) raf = requestAnimationFrame(step);
      })(start);
    }
    let q = 0; const schedule = () => { cancelAnimationFrame(q); q = requestAnimationFrame(() => update(false)); };
    new MutationObserver(list => { if(list.some(m => m.target !== el)) schedule(); })  // ignore the pill's own changes
      .observe(box, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', () => update(true));
    if(window.ResizeObserver) new ResizeObserver(() => update(true)).observe(box);
    update(true);
    return { update };
  }
  window.SlidePill = SlidePill;

  // line icons for the sidebar (replace emoji)
  const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICONS = {
    filesView: I('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    fmReportsView: I('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    alertsView: I('<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5v.01"/>'),
    importDocsView: I('<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>'),
    usersView: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
    mastersView: I('<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'),
    configView: I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>')
  };
  document.querySelectorAll('.sidebar .nav-item').forEach(b => {
    const ic = b.querySelector('.ic'); const svg = ICONS[b.dataset.view];
    if(ic && svg) ic.innerHTML = svg;
  });

  window.toggleTheme = function(){
    const dark = document.documentElement.getAttribute('data-theme') !== 'dark';
    document.documentElement.classList.add('theme-switching');
    if(dark) document.documentElement.setAttribute('data-theme', 'dark'); else document.documentElement.removeAttribute('data-theme');
    try{ localStorage.setItem('dmsTheme', dark ? 'dark' : 'light'); }catch(e){}
  };

  function attach(){
    const sb = document.querySelector('.sidebar');
    if(sb && !sb.classList.contains('has-slide-pill')) SlidePill(sb, '.nav-item', '.nav-item.active:not(.hidden)');
    const tabs = document.getElementById('configTabs');
    if(tabs && !tabs.classList.contains('has-slide-pill')) SlidePill(tabs, '.cfg-tab', '.cfg-tab.active');
    const pills = document.getElementById('configPills');
    if(pills && !pills.classList.contains('has-slide-pill')) SlidePill(pills, '.cfg-pill', '.cfg-pill.active');
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attach); else attach();
})();
</script>
</body>
</html>
