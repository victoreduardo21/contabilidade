'use client';

/**
 * ============================================================================
 * MÓDULO DE CONTABILIDADE - TELA DE CADASTRO DE USUÁRIO CONTÁBIL
 * Localização no VS Code: app/cadastro/page.tsx
 * Rota no Navegador: http://localhost:3003/cadastro
 * Tecnologias: Next.js (App Router), React, TypeScript
 * Descrição: Formulário para criação de novas contas de acesso ao módulo contábil
 *            com enquadramento compacto, suporte a autofill e visual DRB.
 * ============================================================================
 */

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const IMAGEM_FUNDO_BANNER =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyfrvxs2yRce11kl5ltlpEM7YWxSKeOtLMjjNRn_ioOA&s=10';

const LOGO_DRB_PATH = '/drb.jpeg';

export default function CadastroContabilidadePage() {
  const router = useRouter();

  // Estados dos campos do formulário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cpfCnpj, setCpfCnpj] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  const [carregando, setCarregando] = useState(false);
  const [mensagemStatus, setMensagemStatus] = useState('');

  // Endereço da API backend Express
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

  /**
   * Processa o registro do novo usuário no backend
   */
  const handleCadastro = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nome || !email || !senha) {
      setMensagemStatus('⚠️ Preencha todos os campos obrigatórios (*).');
      return;
    }

    if (senha !== confirmarSenha) {
      setMensagemStatus('⚠️ As senhas digitadas não coincidem!');
      return;
    }

    setCarregando(true);
    setMensagemStatus('⏳ A criar o seu acesso contábil...');

    try {
      const baseUrl = apiUrl.replace(/\/$/, '');
      const endpoint = `${baseUrl}/contabilidade/registro`;

      const resposta = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          nome: nome.trim(),
          email: email.trim().toLowerCase(),
          cpfCnpj: cpfCnpj.trim(),
          senha,
        }),
      });

      const textoResposta = await resposta.text();

      if (textoResposta.trim().startsWith('<')) {
        throw new Error('A rota no servidor backend devolveu uma página HTML.');
      }

      const resultado = JSON.parse(textoResposta);

      if (!resposta.ok || !resultado.sucesso) {
        throw new Error(resultado.mensagem || 'Erro ao realizar o cadastro.');
      }

      setMensagemStatus('🎉 Cadastro realizado com sucesso! A redirecionar para o login...');

      setTimeout(() => {
        router.push('/');
      }, 1500);
    } catch (erro: any) {
      console.error('❌ Erro no cadastro:', erro);
      setMensagemStatus(`❌ ${erro.message || 'Erro ao conectar ao servidor.'}`);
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

        .drb-cadastro-input:focus {
          border-color: #10b981 !important;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.25) !important;
        }

        .drb-cadastro-input:-webkit-autofill,
        .drb-cadastro-input:-webkit-autofill:hover,
        .drb-cadastro-input:-webkit-autofill:focus {
          -webkit-text-fill-color: #ffffff !important;
          -webkit-box-shadow: 0 0 0px 1000px rgba(4, 47, 46, 0.85) inset !important;
          transition: background-color 5000s ease-in-out 0s;
        }

        .drb-cadastro-btn:hover:not(:disabled) {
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
        {/* CABEÇALHO */}
        <div style={estilos.cabecalho}>
          <div style={estilos.badgePortal}>PORTAL DA CONTABILIDADE</div>
          <h1 style={estilos.tituloModal}>Criar Conta Contábil</h1>
          <p style={estilos.subtituloModal}>
            Cadastre o seu utilizador para acessar o módulo contábil
          </p>
        </div>

        {/* ALERTA DE STATUS */}
        {mensagemStatus && (
          <div
            style={{
              ...estilos.caixaStatus,
              backgroundColor:
                mensagemStatus.includes('❌') || mensagemStatus.includes('⚠️')
                  ? 'rgba(127, 29, 29, 0.72)'
                  : mensagemStatus.includes('🎉')
                  ? 'rgba(6, 78, 59, 0.78)'
                  : 'rgba(19, 78, 74, 0.75)',
              color: '#ffffff',
              borderColor:
                mensagemStatus.includes('❌') || mensagemStatus.includes('⚠️')
                  ? 'rgba(248, 113, 113, 0.6)'
                  : mensagemStatus.includes('🎉')
                  ? 'rgba(52, 211, 153, 0.65)'
                  : 'rgba(94, 234, 212, 0.6)',
            }}
          >
            {mensagemStatus}
          </div>
        )}

        {/* FORMULÁRIO */}
        <form onSubmit={handleCadastro} style={{ marginTop: '0.95rem' }}>
          <div style={estilos.grupoCampo}>
            <label style={estilos.label}>NOME COMPLETO *</label>
            <input
              type="text"
              required
              placeholder="Ex: Carlos Eduardo Silva"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="drb-cadastro-input"
              style={estilos.inputSofisticado}
            />
          </div>

          <div style={estilos.grupoCampo}>
            <label style={estilos.label}>E-MAIL DE ACESSO *</label>
            <input
              type="email"
              required
              inputMode="email"
              placeholder="contador@empresa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="drb-cadastro-input"
              style={estilos.inputSofisticado}
            />
          </div>

          <div style={estilos.grupoCampo}>
            <label style={estilos.label}>CPF OU CNPJ (OPCIONAL)</label>
            <input
              type="text"
              placeholder="000.000.000-00"
              value={cpfCnpj}
              onChange={(e) => setCpfCnpj(e.target.value)}
              className="drb-cadastro-input"
              style={estilos.inputSofisticado}
            />
          </div>

          <div style={estilos.linhaSenha}>
            <div style={{ flex: 1 }}>
              <label style={estilos.label}>SENHA *</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="drb-cadastro-input"
                style={estilos.inputSofisticado}
              />
            </div>

            <div style={{ flex: 1 }}>
              <label style={estilos.label}>CONFIRMAR *</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                className="drb-cadastro-input"
                style={estilos.inputSofisticado}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={carregando}
            className="drb-cadastro-btn"
            style={estilos.botaoPrincipal}
          >
            {carregando ? '⏳ A Cadastrar...' : 'Concluir Cadastro →'}
          </button>
        </form>

        {/* RODAPÉ LINK PARA VOLTAR AO LOGIN */}
        <div style={estilos.rodapeCard}>
          <span style={{ color: '#cbd5e1' }}>Já possui uma conta? </span>
          <Link href="/" style={estilos.linkLogin}>
            Fazer Login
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
    backgroundImage: `linear-gradient(135deg, rgba(4, 47, 46, 0.72) 0%, rgba(15, 23, 42, 0.66) 100%), url("${IMAGEM_FUNDO_BANNER}")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.9rem 1rem',
    boxSizing: 'border-box',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    position: 'fixed',
    inset: 0,
    zIndex: 9999,
    overflowY: 'auto',
  },
  marcaDaguaContainer: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
    zIndex: 0,
    opacity: 0.12,
  },
  marcaDaguaImagem: {
    width: 'min(760px, 84vw)',
    maxHeight: '360px',
    objectFit: 'contain',
    userSelect: 'none',
  },
  cardElevado: {
    position: 'relative',
    zIndex: 1,
    background:
      'linear-gradient(155deg, rgba(16, 185, 129, 0.22) 0%, rgba(4, 47, 46, 0.76) 55%, rgba(13, 148, 136, 0.26) 100%)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1.5px solid rgba(110, 231, 183, 0.5)',
    padding: '1.5rem 1.85rem',
    borderRadius: '22px',
    maxWidth: '450px',
    width: '100%',
    boxSizing: 'border-box',
    boxShadow:
      '0 0 35px rgba(16, 185, 129, 0.2), inset 0 1px 1px rgba(209, 250, 229, 0.32)',
    margin: 'auto',
  },
  cabecalho: { textAlign: 'center' },
  badgePortal: {
    display: 'inline-block',
    backgroundColor: 'rgba(16, 185, 129, 0.24)',
    border: '1px solid rgba(110, 231, 183, 0.45)',
    color: '#a7f3d0',
    fontSize: '0.66rem',
    fontWeight: '800',
    padding: '0.28rem 0.75rem',
    borderRadius: '20px',
    marginBottom: '0.55rem',
  },
  tituloModal: {
    margin: 0,
    fontSize: '1.5rem',
    fontWeight: '800',
    color: '#ffffff',
  },
  subtituloModal: {
    margin: '0.3rem 0 0 0',
    fontSize: '0.82rem',
    color: '#d1fae5',
    lineHeight: '1.35',
  },
  caixaStatus: {
    padding: '0.6rem 0.75rem',
    borderRadius: '10px',
    fontSize: '0.8rem',
    fontWeight: '600',
    marginTop: '0.75rem',
    textAlign: 'center',
    border: '1px solid',
  },
  grupoCampo: {
    marginBottom: '0.65rem',
  },
  linhaSenha: {
    display: 'flex',
    gap: '0.65rem',
    marginBottom: '0.9rem',
    flexWrap: 'wrap',
  },
  label: {
    display: 'block',
    marginBottom: '0.25rem',
    fontSize: '0.7rem',
    fontWeight: '700',
    color: '#ecfdf5',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  inputSofisticado: {
    width: '100%',
    minHeight: '40px',
    padding: '0.58rem 0.85rem',
    borderRadius: '10px',
    border: '1px solid rgba(110, 231, 183, 0.35)',
    backgroundColor: 'rgba(4, 47, 46, 0.62)',
    color: '#ffffff',
    fontSize: '0.9rem',
    fontWeight: '600',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  },
  botaoPrincipal: {
    width: '100%',
    minHeight: '44px',
    padding: '0.72rem 1rem',
    background: 'linear-gradient(90deg, #059669 0%, #10b981 50%, #0d9488 100%)',
    color: '#ffffff',
    border: '1px solid rgba(167, 243, 208, 0.5)',
    borderRadius: '11px',
    fontWeight: '700',
    fontSize: '0.92rem',
    cursor: 'pointer',
    boxShadow: '0 8px 20px rgba(16, 185, 129, 0.3)',
    transition: 'transform 0.15s ease, filter 0.15s ease',
  },
  rodapeCard: {
    textAlign: 'center',
    marginTop: '0.95rem',
    paddingTop: '0.75rem',
    borderTop: '1px solid rgba(110, 231, 183, 0.25)',
    fontSize: '0.84rem',
  },
  linkLogin: {
    color: '#6ee7b7',
    fontWeight: '700',
    textDecoration: 'none',
    marginLeft: '0.25rem',
  },
};