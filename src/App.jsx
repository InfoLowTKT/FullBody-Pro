import { LINK_CHECKOUT_KIWIFY as LINK, PRECO, EMAIL_SUPORTE, IMAGEM_CAPA, PAGINAS } from './config.js'
import { conteudos, publico, perguntas } from './content.js'

const icones = {
  halter: 'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12',
  ajustes: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',
  barras: 'M5 20v-6M12 20V4M19 20v-10',
  alvo: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
  ficha: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h4',
  subida: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  agenda: 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4',
}

const Icone = ({ nome }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icones[nome]} /></svg>
)

// Enquanto o link não for configurado, o botão leva à seção de oferta.
const Comprar = ({ children = 'QUERO MEU GUIA AGORA', classe = '' }) => (
  <a className={`botao ${classe}`} href={LINK.startsWith('[') ? '#oferta' : LINK}>{children}</a>
)

const Capa = () =>
  IMAGEM_CAPA ? (
    <img className="capa" src={IMAGEM_CAPA} alt="Capa do e-book FULLBODY PRO" />
  ) : (
    <div className="capa capa-css" role="img" aria-label="Capa do e-book FULLBODY PRO">
      <Icone nome="halter" />
      <strong>FULLBODY<br />PRO</strong>
      <span>Guia Prático de Treinamento e Prescrição</span>
    </div>
  )

export default function App() {
  return (
    <>
      <header className="topo wrap">
        <b>FULLBODY PRO</b>
        <Comprar classe="pequeno">Comprar guia</Comprar>
      </header>

      <main>
        <section className="hero wrap">
          <div>
            <h1>FULLBODY PRO</h1>
            <p className="impacto">Aprenda a estruturar treinamentos Fullbody com mais conhecimento e organização.</p>
            <p>Guia Prático de Treinamento e Prescrição: um e-book em PDF sobre fundamentos, volume, intensidade, RIR, progressão de cargas e exemplos de fichas.</p>
            <Comprar />
            <p className="nota">E-book digital por {PRECO}</p>
          </div>
          <div className="palco"><div className="anilha" aria-hidden="true" /><Capa /></div>
        </section>

        <section className="faixa">
          <div className="wrap duas">
            <h2>O corpo todo em cada sessão, com critério</h2>
            <div>
              <p>Fullbody é uma divisão de treinamento em que os principais grupos musculares são trabalhados na mesma sessão.</p>
              <p>Isso pede escolhas: quais exercícios entram, em que ordem, com quanto volume e esforço. O guia reúne esses pontos para ajudar você a compreender e organizar a divisão.</p>
            </div>
          </div>
        </section>

        <section className="wrap">
          <h2>O que você vai encontrar</h2>
          <ul className="cards">
            {conteudos.map(([icone, titulo, texto]) => (
              <li key={titulo}><Icone nome={icone} /><h3>{titulo}</h3><p>{texto}</p></li>
            ))}
          </ul>
        </section>

        <section className="wrap duas">
          <h2>Para quem é este guia?</h2>
          <ul className="publico">
            {publico.map(([titulo, texto]) => (
              <li key={titulo}><h3>{titulo}</h3><p>{texto}</p></li>
            ))}
          </ul>
        </section>

        <section className="wrap">
          <h2>Prévia do material</h2>
          <div className="paginas">
            {PAGINAS.map(({ titulo, imagem }) => (
              <figure key={titulo}>
                <div className="folha">
                  {imagem ? <img src={imagem} alt={`Página: ${titulo}`} loading="lazy" /> : <span>Imagem da página em breve</span>}
                </div>
                <figcaption>{titulo}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="wrap" id="oferta">
          <div className="oferta">
            <h2>Leve o FULLBODY PRO</h2>
            <p>Material digital em PDF</p>
            <p className="preco">{PRECO}</p>
            <Comprar classe="escuro" />
          </div>
        </section>

        <section className="wrap faq">
          <h2>Perguntas frequentes</h2>
          {perguntas.map(([p, r]) => (
            <details key={p}><summary>{p}</summary><p>{r}</p></details>
          ))}
        </section>
      </main>

      <footer className="wrap">
        <b>FULLBODY PRO</b>
        <p>Produto digital (e-book em PDF). Nenhum item físico é enviado.</p>
        <p>Suporte: {bodyfull44@gmail.com}</p>
        <p>Conteúdo educativo. Não substitui a avaliação e o acompanhamento de um profissional habilitado.</p>
        <p>© {new Date().getFullYear()} FULLBODY PRO. Todos os direitos reservados. Proibida a reprodução ou distribuição sem autorização.</p>
      </footer>

      <div className="barra-mobile"><span>{PRECO}</span><Comprar classe="pequeno">Quero meu guia</Comprar></div>
    </>
  )
}
