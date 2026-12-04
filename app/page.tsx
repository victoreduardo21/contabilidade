'use client';

/**
 * ============================================================================
 * MÓDULO DE CONTABILIDADE - TELA DE LOGIN (COM IMAGEM DE FUNDO E GLASSMORPHISM)
 * Localização no VS Code: app/page.tsx
 * Rota no Navegador: http://localhost:3003/
 * Tecnologias: Next.js (App Router), React, TypeScript
 * Descrição: Formulário de autenticação centralizado da contabilidade com
 *            imagem de fundo, cartão glassmorphism verde e marca d'água DRB.
 * ============================================================================
 */

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const IMAGEM_FUNDO_BANNER =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyfrvxs2yRce11kl5ltlpEM7YWxSKeOtLMjjNRn_ioOA&s=10';

const LOGO_DRB_PATH = '/drb.jpeg';

export default function LoginContabilidadePage() {
  const router = useRouter();

  // Estados dos campos de login
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [mensagemStatus, setMensagemStatus] = useState('');

  // Endereço do Servidor Express
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

  /**
   * Processa o login do utilizador da contabilidade
   */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !senha) {
      setMensagemStatus('⚠️ Por favor, informe o e-mail e a senha.');
      return;
    }

    setCarregando(true);
    setMensagemStatus('⏳ A autenticar no módulo contábil...');

    try {
      const baseUrl = apiUrl.replace(/\/$/, '');
      const endpoint = `${baseUrl}/contabilidade/login`;

      const resposta = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          senha,
        }),
      });

      const resultado = await resposta.json();

      if (!resposta.ok || !resultado.sucesso) {
        throw new Error(resultado.mensagem || 'E-mail ou senha incorretos.');
      }

      // Guarda a sessão no localStorage
      localStorage.setItem('token_contabilidade', resultado.token || 'autenticado');
      localStorage.setItem('usuario_contabilidade', JSON.stringify(resultado.usuario));

      setMensagemStatus('🎉 Acesso autorizado! A redirecionar...');

      setTimeout(() => {
        router.push('/dashboard');
      }, 800);
    } catch (erro: any) {
      console.error('❌ Erro no login de contabilidade:', erro);

      if (erro.message === 'Failed to fetch') {
        setMensagemStatus(
          `❌ Não foi possível conectar ao servidor (${apiUrl}). Verifique se o backend está ativo.`
        );
      } else {
        setMensagemStatus(`❌ ${erro.message}`);
      }
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div style={estilos.containerGeral}>
      <style jsx global>{`
        html,
        body {
          margin: 0 !important;
          padding: 0 !important;
          overflow-x: hidden !important;
          background-color: #042f2e !important;
        }

        .drb-login-input:focus {
          border-color: #10b981 !important;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.25) !important;
        }

        .drb-login-btn:hover:not(:disabled) {
          filter: brightness(1.07);
          transform: translateY(-1px);
        }
      `}</style>

      {/* MARCA D'ÁGUA SUTIL DO LOGO DRB SOBRE A IMAGEM DE FUNDO */}
      <div style={estilos.marcaDaguaContainer} aria-hidden="true">
        <img src={LOGO_DRB_PATH} alt="" style={estilos.marcaDaguaImagem} />
      </div>

      {/* CARTÃO TRANSLÚCIDO CENTRALIZADO */}
      <div style={estilos.cardElevado}>
        {/* CABEÇALHO DO CARD */}
        <div style={estilos.cabecalho}>
          <div style={estilos.badgePortal}>PORTAL DA CONTABILIDADE</div>
          <h1 style={estilos.tituloModal}>Aceda à sua Conta</h1>
          <p style={estilos.subtituloModal}>
            Consulte as consolidações de RPA, impostos e relatórios contábeis em tempo real
          </p>
        </div>

        {/* ALERTA DE STATUS */}
        {mensagemStatus && (
          <div
            style={{
              ...estilos.caixaStatus,
              backgroundColor: mensagemStatus.includes('❌')
                ? 'rgba(127, 29, 29, 0.72)'
                : mensagemStatus.includes('🎉')
                ? 'rgba(6, 78, 59, 0.78)'
                : 'rgba(19, 78, 74, 0.75)',
              color: '#ffffff',
              borderColor: mensagemStatus.includes('❌')
                ? 'rgba(248, 113, 113, 0.6)'
                : mensagemStatus.includes('🎉')
                ? 'rgba(52, 211, 153, 0.65)'
                : 'rgba(94, 234, 212, 0.6)',
            }}
          >
            {mensagemStatus}
          </div>
        )}

        {/* FORMULÁRIO DE AUTENTICAÇÃO */}
        <form onSubmit={handleLogin} style={{ marginTop: '1.5rem' }}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={estilos.label}>E-MAIL *</label>
            <input
              type="email"
              required
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              placeholder="contador@empresa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="drb-login-input"
              style={estilos.inputSofisticado}
            />
          </div>

          <div style={{ marginBottom: '1.75rem' }}>
            <div style={estilos.caixaLabelSenha}>
              <label style={estilos.label}>SENHA *</label>
            </div>
            <input
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="drb-login-input"
              style={estilos.inputSofisticado}
            />
          </div>

          <button
            type="submit"
            disabled={carregando}
            className="drb-login-btn"
            style={estilos.botaoPrincipal}
          >
            {carregando ? '⏳ A autenticar...' : 'Entrar no Portal →'}
          </button>
        </form>

        {/* RODAPÉ DO CARD */}
        <div style={estilos.rodapeCard}>
          <span style={{ color: '#cbd5e1' }}>Ainda não tem cadastro? </span>
          <Link href="/cadastro" style={estilos.linkRegistro}>
            Criar conta agora
          </Link>
        </div>
      </div>
    </div>
  );
}

const estilos: { [key: string]: React.CSSProperties } = {
  containerGeral: {
    minHeight: '100dvh',
    width: '100vw',
    backgroundColor: '#042f2e',
    backgroundImage: `linear-gradient(135deg, rgba(4, 47, 46, 0.68) 0%, rgba(15, 23, 42, 0.62) 100%), url("${IMAGEM_FUNDO_BANNER}")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1.5rem',
    boxSizing: 'border-box',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    position: 'fixed',
    inset: 0,
    zIndex: 9999,
    overflow: 'hidden',
  },
  marcaDaguaContainer: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
    zIndex: 0,
    opacity: 0.14,
  },
  marcaDaguaImagem: {
    width: 'min(720px, 82vw)',
    maxHeight: '380px',
    objectFit: 'contain',
    userSelect: 'none',
  },
  cardElevado: {
    position: 'relative',
    zIndex: 1,
    background:
      'linear-gradient(155deg, rgba(16, 185, 129, 0.24) 0%, rgba(4, 47, 46, 0.68) 55%, rgba(13, 148, 136, 0.28) 100%)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1.5px solid rgba(110, 231, 183, 0.55)',
    padding: '2.75rem 2.25rem',
    borderRadius: '24px',
    maxWidth: '440px',
    width: '100%',
    boxSizing: 'border-box',
    boxShadow:
      '0 0 35px rgba(16, 185, 129, 0.22), inset 0 1px 1px rgba(209, 250, 229, 0.35)',
  },
  cabecalho: { textAlign: 'center' },
  badgePortal: {
    display: 'inline-block',
    backgroundColor: 'rgba(16, 185, 129, 0.24)',
    border: '1px solid rgba(110, 231, 183, 0.45)',
    color: '#a7f3d0',
    fontSize: '0.7rem',
    fontWeight: '800',
    padding: '0.35rem 0.85rem',
    borderRadius: '20px',
    marginBottom: '1rem',
  },
  tituloModal: {
    margin: 0,
    fontSize: '1.75rem',
    fontWeight: '800',
    color: '#ffffff',
  },
  subtituloModal: {
    margin: '0.5rem 0 0 0',
    fontSize: '0.875rem',
    color: '#d1fae5',
    lineHeight: '1.45',
  },
  caixaStatus: {
    padding: '0.85rem',
    borderRadius: '10px',
    fontSize: '0.85rem',
    fontWeight: '600',
    marginTop: '1.25rem',
    textAlign: 'center',
    border: '1px solid',
  },
  label: {
    display: 'block',
    fontSize: '0.8rem',
    fontWeight: '700',
    color: '#ecfdf5',
    textTransform: 'uppercase',
  },
  caixaLabelSenha: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.4rem',
  },
  inputSofisticado: {
    width: '100%',
    padding: '0.85rem 1rem',
    borderRadius: '12px',
    border: '1px solid rgba(110, 231, 183, 0.35)',
    backgroundColor: 'rgba(4, 47, 46, 0.58)',
    color: '#ffffff',
    fontSize: '0.95rem',
    fontWeight: '600',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  },
  botaoPrincipal: {
    width: '100%',
    padding: '0.9rem',
    background: 'linear-gradient(90deg, #059669 0%, #10b981 50%, #0d9488 100%)',
    color: '#ffffff',
    border: '1px solid rgba(167, 243, 208, 0.5)',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '0.95rem',
    cursor: 'pointer',
    boxShadow: '0 8px 20px rgba(16, 185, 129, 0.32)',
    transition: 'transform 0.15s ease, filter 0.15s ease',
  },
  rodapeCard: {
    textAlign: 'center',
    marginTop: '1.75rem',
    paddingTop: '1.15rem',
    borderTop: '1px solid rgba(110, 231, 183, 0.25)',
    fontSize: '0.875rem',
  },
  linkRegistro: {
    color: '#6ee7b7',
    fontWeight: '700',
    textDecoration: 'none',
    marginLeft: '0.35rem',
  },
};