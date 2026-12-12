(function() {
  "use strict";

  var STYLE_ID = "carioca-ui-style";
  var ROOT_ID = "carioca-ui-root";

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = [
      "#carioca-ui-root{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;background:radial-gradient(65% 65% at 50% 45%,rgba(8,28,22,.62),rgba(4,7,12,.86));backdrop-filter:blur(8px);font-family:'Segoe UI',Roboto,Arial,sans-serif;color:#f8fafc;user-select:none;-webkit-tap-highlight-color:transparent;padding:14px;box-sizing:border-box}",
      "#carioca-ui-root.open{display:flex;animation:cuiFade .2s ease}",
      "@keyframes cuiFade{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}",
      ".cui-card{width:min(94vw,860px);max-height:90vh;display:flex;flex-direction:column;background:linear-gradient(155deg,rgba(14,20,30,.96),rgba(8,12,19,.98));border:1.5px solid rgba(0,230,118,.35);border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.7),0 0 36px rgba(0,230,118,.14);overflow:hidden}",
      ".cui-head{display:flex;align-items:center;justify-content:space-between;padding:12px 18px;background:linear-gradient(90deg,rgba(0,230,118,.14),rgba(255,202,40,.08),transparent);border-bottom:1px solid rgba(255,255,255,.08)}",
      ".cui-brand{display:flex;align-items:center;gap:10px}",
      ".cui-flag{font-size:20px;line-height:1}",
      ".cui-title{font-size:16px;font-weight:900;letter-spacing:.6px;color:#fff}",
      ".cui-sub{font-size:11px;font-weight:700;color:#94a3b8;letter-spacing:.4px}",
      ".cui-close{width:34px;height:34px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#f8fafc;font-size:16px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center}",
      ".cui-close:active{transform:scale(.92);background:rgba(239,68,68,.3)}",
      /* MENU */
      ".cui-menu-wrap{padding:16px 18px 18px;display:flex;flex-direction:column;gap:14px;overflow-y:auto}",
      ".cui-profile-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}",
      ".cui-prof-left{display:flex;align-items:center;gap:10px}",
      ".cui-avatar{width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#00e676,#009688);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;color:#04120b;box-shadow:0 0 14px rgba(0,230,118,.4)}",
      ".cui-pname{font-size:14px;font-weight:800;color:#fff}",
      ".cui-pmeta{font-size:11px;color:#94a3b8;font-weight:700}",
      ".cui-money{font-size:14px;font-weight:900;color:#4ade80;background:rgba(34,197,94,.12);border:1px solid rgba(34,197,94,.3);padding:6px 12px;border-radius:10px}",
      ".cui-menu-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px}",
      ".cui-mbtn{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:18px 12px;border-radius:15px;background:linear-gradient(160deg,rgba(255,255,255,.06),rgba(255,255,255,.02));border:1.5px solid rgba(255,255,255,.1);cursor:pointer;transition:transform .12s ease,border-color .15s ease,box-shadow .15s ease;text-align:center}",
      ".cui-mbtn:active{transform:scale(.95)}",
      ".cui-mbtn.gold{border-color:rgba(255,202,40,.45);background:linear-gradient(160deg,rgba(255,202,40,.14),rgba(255,152,0,.04))}",
      ".cui-mbtn.green{border-color:rgba(0,230,118,.45);background:linear-gradient(160deg,rgba(0,230,118,.14),rgba(0,150,136,.04))}",
      ".cui-micon{width:46px;height:46px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.07)}",
      ".cui-micon svg{width:26px;height:26px}",
      ".cui-mlabel{font-size:13px;font-weight:900;color:#fff;letter-spacing:.3px}",
      ".cui-mdesc{font-size:10.5px;color:#94a3b8;font-weight:600}",
      /* INVENTARIO */
      ".cui-inv-body{display:grid;grid-template-columns:220px 1fr;min-height:0;flex:1;overflow:hidden}",
      "@media(max-width:640px){.cui-inv-body{grid-template-columns:1fr;overflow-y:auto}}",
      ".cui-side{padding:14px;border-right:1px solid rgba(255,255,255,.08);background:rgba(0,0,0,.22);display:flex;flex-direction:column;gap:12px}",
      ".cui-stat{display:flex;flex-direction:column;gap:4px}",
      ".cui-stat-row{display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#cbd5e1}",
      ".cui-bar{height:7px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}",
      ".cui-bar i{display:block;height:100%;border-radius:99px}",
      ".cui-sbtn{width:100%;padding:10px 12px;border-radius:11px;border:none;font-size:12px;font-weight:900;cursor:pointer;letter-spacing:.4px}",
      ".cui-sbtn.shop{background:linear-gradient(135deg,#00e676,#00b248);color:#04160b;box-shadow:0 6px 18px rgba(0,230,118,.28)}",
      ".cui-sbtn.clear{background:rgba(239,68,68,.14);color:#fca5a5;border:1px solid rgba(239,68,68,.35)}",
      ".cui-sbtn:active{transform:scale(.96)}",
      ".cui-main{padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-height:0;overflow:hidden}",
      ".cui-tabs{display:flex;gap:6px;flex-wrap:wrap}",
      ".cui-tab{padding:6px 11px;border-radius:99px;font-size:11px;font-weight:800;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#cbd5e1;cursor:pointer}",
      ".cui-tab.on{background:#00e676;color:#04160b;border-color:#00e676}",
      ".cui-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:10px;overflow-y:auto;padding-right:4px;flex:1;align-content:start}",
      ".cui-item{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:8px;padding:11px;border-radius:13px;background:rgba(255,255,255,.045);border:1.5px solid rgba(255,255,255,.09);overflow:hidden}",
      ".cui-item.eq{border-color:rgba(0,230,118,.65);background:linear-gradient(160deg,rgba(0,230,118,.13),rgba(255,255,255,.03));box-shadow:0 0 18px rgba(0,230,118,.14)}",
      ".cui-rar-bar{position:absolute;top:0;left:0;right:0;height:3px}",
      ".cui-item-top{display:flex;align-items:center;justify-content:space-between;gap:6px}",
      ".cui-badge{font-size:9.5px;font-weight:900;padding:2px 7px;border-radius:99px;letter-spacing:.4px}",
      ".cui-badge.eq{background:rgba(0,230,118,.22);color:#4ade80;border:1px solid rgba(0,230,118,.45)}",
      ".cui-badge.st{background:rgba(148,163,184,.16);color:#cbd5e1}",
      ".cui-iname{font-size:12.5px;font-weight:800;color:#fff;line-height:1.25}",
      ".cui-imeta{font-size:10.5px;color:#94a3b8;font-weight:700}",
      ".cui-ibtn{width:100%;padding:7px 8px;border-radius:9px;border:none;font-size:11px;font-weight:900;cursor:pointer;letter-spacing:.4px}",
      ".cui-ibtn.equip{background:#00e676;color:#04160b}",
      ".cui-ibtn.unequip{background:rgba(245,158,11,.2);color:#fcd34d;border:1px solid rgba(245,158,11,.4)}",
      ".cui-ibtn:active{transform:scale(.95)}",
      ".cui-empty{grid-column:1/-1;text-align:center;padding:34px 16px;color:#94a3b8;display:flex;flex-direction:column;align-items:center;gap:10px}"
    ].join("");
    document.head.appendChild(s);
  }

  function getRoot() {
    injectStyle();
    var r = document.getElementById(ROOT_ID);
    if (!r) {
      r = document.createElement("div");
      r.id = ROOT_ID;
      document.body.appendChild(r);
    }
    return r;
  }

  function sendBridge(acao, valor) {
    try {
      if (window.BCBridge && window.BCBridge.enviar) {
        window.BCBridge.enviar(String(acao), String(valor == null ? "" : valor));
      }
    } catch (e) {}
  }

  function closeBridge() {
    var r = document.getElementById(ROOT_ID);
    if (r) { r.classList.remove("open"); r.innerHTML = ""; }
    try {
      if (window.BCBridge && window.BCBridge.fechar) window.BCBridge.fechar();
    } catch (e) {}
  }

  function fmtMoney(n) {
    return (Number(n) || 0).toLocaleString("pt-BR");
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var RAR_COLORS = ["#94a3b8", "#22c55e", "#3b82f6", "#a855f7", "#f59e0b"];
  var RAR_NAMES = ["Comum", "Incomum", "Raro", "Epico", "Lendario"];
  var CAT_NAMES = { 1: "Costas", 2: "Cabeca", 3: "Pets", 4: "Mascaras", 5: "Rosto" };

  var ICONS = {
    inventario: '<svg viewBox="0 0 24 24" fill="none" stroke="#00e676" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7V5a4 4 0 0 1 8 0v2"/><rect x="4" y="7" width="16" height="14" rx="4"/><path d="M4 13h16"/><rect x="10" y="14" width="4" height="3" rx="1"/></svg>',
    suporte: '<svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 8v4"/><circle cx="12" cy="14.5" r=".5" fill="#38bdf8"/></svg>',
    loja: '<svg viewBox="0 0 24 24" fill="none" stroke="#ffca28" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    promocional: '<svg viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13"/><path d="M3 12h18"/><path d="M12 8c-1.5-3-5-3-5-1s3.5 1 5 1zm0 0c1.5-3 5-3 5-1s-3.5 1-5 1z"/></svg>',
    configuracoes: '<svg viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>'
  };

  function renderMenu(d) {
    var root = getRoot();
    var nome = d.nome || "Jogador";
    var pid = d.id != null ? d.id : 0;
    var nivel = d.nivel != null ? d.nivel : 1;
    var dinheiro = d.dinheiro != null ? d.dinheiro : 0;
    var inicial = (String(nome).trim().charAt(0) || "C").toUpperCase();

    var cards = [
      { id: "inventario", label: "Inventário", desc: "Seus acessórios e mochila", cls: "green" },
      { id: "suporte", label: "Suporte", desc: "Falar com a administração", cls: "" },
      { id: "loja", label: "Loja", desc: "Comprar acessórios", cls: "gold" },
      { id: "promocional", label: "Código Promocional", desc: "Resgatar recompensas", cls: "" },
      { id: "configuracoes", label: "Configurações", desc: "Fome, danças e ajustes", cls: "" }
    ];

    var gridHtml = cards.map(function(c) {
      return '<div class="cui-mbtn ' + c.cls + '" data-menu="' + c.id + '">' +
        '<div class="cui-micon">' + ICONS[c.id] + '</div>' +
        '<div class="cui-mlabel">' + c.label + '</div>' +
        '<div class="cui-mdesc">' + c.desc + '</div>' +
      '</div>';
    }).join("");

    root.innerHTML =
      '<div class="cui-card">' +
        '<div class="cui-head">' +
          '<div class="cui-brand"><span class="cui-flag">\uD83C\uDDE7\uD83C\uDDF7</span><div><div class="cui-title">CARIOCA BRASIL · MENU</div><div class="cui-sub">SERVIDOR #01</div></div></div>' +
          '<button class="cui-close" id="cui-close-btn">✕</button>' +
        '</div>' +
        '<div class="cui-menu-wrap">' +
          '<div class="cui-profile-bar">' +
            '<div class="cui-prof-left">' +
              '<div class="cui-avatar">' + esc(inicial) + '</div>' +
              '<div><div class="cui-pname">' + esc(nome) + ' (' + pid + ')</div><div class="cui-pmeta">Nível ' + nivel + '</div></div>' +
            '</div>' +
            '<div class="cui-money">R$ ' + fmtMoney(dinheiro) + '</div>' +
          '</div>' +
          '<div class="cui-menu-grid">' + gridHtml + '</div>' +
        '</div>' +
      '</div>';

    root.classList.add("open");
    document.getElementById("cui-close-btn").onclick = closeBridge;
    root.querySelectorAll("[data-menu]").forEach(function(el) {
      el.onclick = function() {
        var id = el.getAttribute("data-menu");
        root.classList.remove("open");
        sendBridge("menu", id);
      };
    });
  }

  var activeTab = "all";

  function renderInventario(d) {
    var root = getRoot();
    var nome = d.nome || "Jogador";
    var pid = d.id != null ? d.id : 0;
    var nivel = d.nivel != null ? d.nivel : 1;
    var dinheiro = d.dinheiro != null ? d.dinheiro : 0;
    var hp = Math.max(0, Math.min(100, Number(d.hp || 0)));
    var ar = Math.max(0, Math.min(100, Number(d.ar || 0)));
    var fo = Math.max(0, Math.min(100, Number(d.fo || 0)));
    var itens = Array.isArray(d.itens) ? d.itens : [];
    var eqCount = itens.filter(function(it) { return Number(it.e) > 0; }).length;
    var inicial = (String(nome).trim().charAt(0) || "C").toUpperCase();

    var tabs = [
      { id: "all", label: "Todos (" + itens.length + ")" },
      { id: "eq", label: "Equipados (" + eqCount + ")" },
      { id: "1", label: "Costas" },
      { id: "2", label: "Cabeça" },
      { id: "5", label: "Rosto" },
      { id: "4", label: "Máscaras" },
      { id: "3", label: "Pets" }
    ];

    var filtered = itens.filter(function(it) {
      if (activeTab === "all") return true;
      if (activeTab === "eq") return Number(it.e) > 0;
      return String(it.c) === activeTab;
    });

    var gridHtml = "";
    if (filtered.length === 0) {
      gridHtml = '<div class="cui-empty">' +
        '<div style="font-size:28px">🎒</div>' +
        '<div style="font-weight:800;color:#e2e8f0;font-size:14px">' + (itens.length === 0 ? "Sua mochila ainda está vazia" : "Nenhum acessório nesta categoria") + '</div>' +
        '<div style="font-size:12px">Compre asas, bonés, máscaras e pets na Loja — eles aparecem aqui e equipam automaticamente no personagem.</div>' +
        '<button class="cui-sbtn shop" style="max-width:220px;margin-top:6px" id="cui-empty-shop">ABRIR LOJA DE ACESSÓRIOS</button>' +
      '</div>';
    } else {
      gridHtml = filtered.map(function(it) {
        var eq = Number(it.e) > 0;
        var rar = Math.max(0, Math.min(4, Number(it.r || 0)));
        var catNome = CAT_NAMES[it.c] || "Acessório";
        return '<div class="cui-item ' + (eq ? "eq" : "") + '">' +
          '<div class="cui-rar-bar" style="background:' + RAR_COLORS[rar] + '"></div>' +
          '<div class="cui-item-top">' +
            '<span class="cui-badge ' + (eq ? "eq" : "st") + '">' + (eq ? "EQUIPADO" : "GUARDADO") + '</span>' +
            '<span style="font-size:10px;font-weight:800;color:' + RAR_COLORS[rar] + '">' + RAR_NAMES[rar] + '</span>' +
          '</div>' +
          '<div>' +
            '<div class="cui-iname">' + esc(it.n || ("Modelo #" + it.m)) + '</div>' +
            '<div class="cui-imeta">Encaixe: ' + esc(catNome) + '</div>' +
          '</div>' +
          '<button class="cui-ibtn ' + (eq ? "unequip" : "equip") + '" data-act="' + (eq ? "inv_tirar" : "inv_equipar") + '" data-mod="' + it.m + '">' +
            (eq ? "GUARDAR" : "EQUIPAR") +
          '</button>' +
        '</div>';
      }).join("");
    }

    var tabsHtml = tabs.map(function(t) {
      return '<div class="cui-tab ' + (activeTab === t.id ? "on" : "") + '" data-tab="' + t.id + '">' + t.label + '</div>';
    }).join("");

    root.innerHTML =
      '<div class="cui-card">' +
        '<div class="cui-head">' +
          '<div class="cui-brand"><span class="cui-flag">\uD83C\uDDE7\uD83C\uDDF7</span><div><div class="cui-title">INVENTÁRIO · MOCHILA</div><div class="cui-sub">' + itens.length + '/' + (d.max || 40) + ' acessórios · ' + eqCount + ' equipados</div></div></div>' +
          '<button class="cui-close" id="cui-close-btn">✕</button>' +
        '</div>' +
        '<div class="cui-inv-body">' +
          '<div class="cui-side">' +
            '<div class="cui-prof-left">' +
              '<div class="cui-avatar">' + esc(inicial) + '</div>' +
              '<div><div class="cui-pname">' + esc(nome) + ' (' + pid + ')</div><div class="cui-pmeta">Nível ' + nivel + ' · R$ ' + fmtMoney(dinheiro) + '</div></div>' +
            '</div>' +
            '<div class="cui-stat"><div class="cui-stat-row"><span>Vida</span><span>' + hp + '%</span></div><div class="cui-bar"><i style="width:' + hp + '%;background:#ef4444"></i></div></div>' +
            '<div class="cui-stat"><div class="cui-stat-row"><span>Colete</span><span>' + ar + '%</span></div><div class="cui-bar"><i style="width:' + ar + '%;background:#38bdf8"></i></div></div>' +
            '<div class="cui-stat"><div class="cui-stat-row"><span>Fome</span><span>' + fo + '%</span></div><div class="cui-bar"><i style="width:' + fo + '%;background:#f59e0b"></i></div></div>' +
            '<div style="margin-top:auto;display:flex;flex-direction:column;gap:8px">' +
              '<button class="cui-sbtn shop" id="cui-go-shop">LOJA DE ACESSÓRIOS</button>' +
              '<button class="cui-sbtn clear" id="cui-clear-all">TIRAR TODOS</button>' +
            '</div>' +
          '</div>' +
          '<div class="cui-main">' +
            '<div class="cui-tabs">' + tabsHtml + '</div>' +
            '<div class="cui-grid">' + gridHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    root.classList.add("open");
    document.getElementById("cui-close-btn").onclick = closeBridge;
    document.getElementById("cui-go-shop").onclick = function() {
      root.classList.remove("open");
      sendBridge("inv_loja", "1");
    };
    document.getElementById("cui-clear-all").onclick = function() {
      sendBridge("inv_tirartudo", "1");
    };
    var emptyShop = document.getElementById("cui-empty-shop");
    if (emptyShop) {
      emptyShop.onclick = function() {
        root.classList.remove("open");
        sendBridge("inv_loja", "1");
      };
    }
    root.querySelectorAll("[data-tab]").forEach(function(el) {
      el.onclick = function() {
        activeTab = el.getAttribute("data-tab");
        renderInventario(d);
      };
    });
    root.querySelectorAll("[data-act]").forEach(function(el) {
      el.onclick = function() {
        sendBridge(el.getAttribute("data-act"), el.getAttribute("data-mod"));
      };
    });
  }

  var origAbrir = window.bcAbrir;
  window.bcAbrir = function(tela, dados) {
    var t = String(tela || "");
    if (t === "menu" || t === "menu_geral" || t === "inventario") {
      var obj = dados;
      if (typeof obj === "string") {
        try { obj = JSON.parse(obj || "{}"); } catch (e) { obj = {}; }
      }
      if (t === "inventario") renderInventario(obj || {});
      else renderMenu(obj || {});
      return true;
    }
    var r = document.getElementById(ROOT_ID);
    if (r) { r.classList.remove("open"); r.innerHTML = ""; }
    if (typeof origAbrir === "function") return origAbrir.apply(this, arguments);
    return false;
  };
})();
