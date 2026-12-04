'use client';

/**
 * ============================================================================
 * COMPONENTE: BARRA DE NAVEGAÇÃO LATERAL (SIDEBAR CONTÁBIL)
 * Localização no VS Code: app/components/Sidebar.tsx
 * Tecnologias: Next.js (App Router), React, TypeScript
 * Descrição: Menu lateral responsivo para o módulo de contabilidade com a
 *            identidade visual verde-petróleo/esmeralda do Navbar DRB e
 *            alinhamento limpo para não sobrepor o rodapé.
 * ============================================================================
 */

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function SidebarContabilidade() {
  const pathname = usePathname();
  const router = useRouter();

  const [menuAbertoMobile, setMenuAbertoMobile] = useState(false);

  const handleSair = () => {
    localStorage.removeItem('token_contabilidade');
    localStorage.removeItem('usuario_contabilidade');
    router.push('/');
  };

  if (pathname === '/' || pathname === '/cadastro') {
    return null;
  }

  return (
    <>
      {/* BOTÃO MÓVEL (Visível apenas quando necessário) */}
      <button
        onClick={() => setMenuAbertoMobile(!menuAbertoMobile)}
        style={estilos.botaoToggleMobile}
      >
        {menuAbertoMobile ? '✖ Fechar Menu' : '☰ Menu Contábil'}
      </button>

      {/* PAINEL LATERAL / SIDEBAR */}
      <aside
        style={{
          ...estilos.sidebarContainer,
          transform: menuAbertoMobile ? 'translateX(0)' : undefined,
        }}
      >
        {/* CABEÇALHO DA SIDEBAR */}
        <div style={estilos.cabecalhoSidebar}>
          <div style={estilos.badgeModulo}>MÓDULO CONTÁBIL</div>
          <h2 style={estilos.tituloEmpresa}>Contabilidade</h2>
          <p style={estilos.subtituloEmpresa}>Gestão de RPAs & Fretes</p>
        </div>

        {/* NAVEGAÇÃO DE LINKS */}
        <nav style={estilos.navContainer}>
          <Link
            href="/dashboard"
            onClick={() => setMenuAbertoMobile(false)}
            style={{
              ...estilos.linkItem,
              ...(pathname === '/dashboard' ? estilos.linkAtivo : {}),
            }}
          >
            <span
              style={{
                ...estilos.indicador,
                backgroundColor: pathname === '/dashboard' ? '#042f2e' : '#6ee7b7',
              }}
            />
            <span style={estilos.textoItem}>📊 Fechamento de RPA</span>
          </Link>

          <Link
            href="/caminhoneiros"
            onClick={() => setMenuAbertoMobile(false)}
            style={{
              ...estilos.linkItem,
              ...(pathname === '/caminhoneiros' ? estilos.linkAtivo : {}),
            }}
          >
            <span
              style={{
                ...estilos.indicador,
                backgroundColor: pathname === '/caminhoneiros' ? '#042f2e' : '#6ee7b7',
              }}
            />
            <span style={estilos.textoItem}>🚚 Caminhoneiros</span>
          </Link>

          <Link
            href="/tabelas"
            onClick={() => setMenuAbertoMobile(false)}
            style={{
              ...estilos.linkItem,
              ...(pathname === '/tabelas' ? estilos.linkAtivo : {}),
            }}
          >
            <span
              style={{
                ...estilos.indicador,
                backgroundColor: pathname === '/tabelas' ? '#042f2e' : '#6ee7b7',
              }}
            />
            <span style={estilos.textoItem}>📋 Tabelas IRRF / Gov.</span>
          </Link>
        </nav>

        {/* RODAPÉ DA SIDEBAR COM ESPAÇO LIVRE DO FLUTUANTE DO DEVTOOLS */}
        <div style={estilos.rodapeSidebar}>
          <button onClick={handleSair} style={estilos.botaoSair}>
            🚪 Sair do Sistema
          </button>
        </div>
      </aside>
    </>
  );
}

// Estilos Responsivos Inline — Paleta do Navbar DRB
const estilos: { [key: string]: React.CSSProperties } = {
  sidebarContainer: {
    width: '250px',
    height: '100dvh',
    background: 'linear-gradient(180deg, #064e3b 0%, #042f2e 100%)',
    color: '#ecfdf5',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '1.35rem 0.9rem 4.5rem 0.9rem',
    boxSizing: 'border-box',
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 900,
    borderRight: '1px solid rgba(110, 231, 183, 0.2)',
    boxShadow: '2px 0 12px rgba(0, 0, 0, 0.25)',
    transition: 'transform 0.3s ease-in-out',
  },
  cabecalhoSidebar: {
    paddingBottom: '1.1rem',
    borderBottom: '1px solid rgba(110, 231, 183, 0.22)',
  },
  badgeModulo: {
    display: 'inline-block',
    backgroundColor: '#10b981',
    color: '#042f2e',
    fontSize: '0.65rem',
    fontWeight: '800',
    padding: '0.25rem 0.65rem',
    borderRadius: '12px',
    marginBottom: '0.5rem',
    letterSpacing: '0.5px',
  },
  tituloEmpresa: {
    margin: 0,
    fontSize: '1.25rem',
    fontWeight: '800',
    color: '#6ee7b7',
  },
  subtituloEmpresa: {
    margin: '0.2rem 0 0 0',
    fontSize: '0.82rem',
    color: '#a7f3d0',
  },
  navContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginTop: '1.25rem',
    flex: 1,
  },
  linkItem: {
    padding: '0.75rem 0.85rem',
    borderRadius: '8px',
    color: '#d1fae5',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.86rem',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'rgba(6, 95, 70, 0.35)',
    border: '1px solid rgba(110, 231, 183, 0.12)',
    transition: 'all 0.15s ease-in-out',
  },
  linkAtivo: {
    backgroundColor: '#10b981',
    color: '#042f2e',
    fontWeight: '700',
    border: '1px solid #a7f3d0',
  },
  indicador: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    marginRight: '0.6rem',
    flexShrink: 0,
  },
  textoItem: {
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  rodapeSidebar: {
    paddingTop: '0.9rem',
    borderTop: '1px solid rgba(110, 231, 183, 0.22)',
  },
  botaoSair: {
    width: '100%',
    padding: '0.68rem',
    borderRadius: '8px',
    border: '1px solid rgba(110, 231, 183, 0.35)',
    backgroundColor: 'rgba(4, 47, 46, 0.85)',
    color: '#ecfdf5',
    fontWeight: '700',
    fontSize: '0.84rem',
    cursor: 'pointer',
  },
  botaoToggleMobile: {
    position: 'fixed',
    bottom: '1rem',
    right: '1rem',
    zIndex: 1000,
    backgroundColor: '#10b981',
    color: '#042f2e',
    border: '1px solid #a7f3d0',
    padding: '0.75rem 1.25rem',
    borderRadius: '30px',
    fontWeight: '800',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.4)',
    cursor: 'pointer',
    display: 'none',
  },
};