import { faults } from '../data/content'
import SectionHead from './SectionHead'
import './faults.css'

export default function Faults() {
  const imageCount = faults.reduce((total, fault) => total + fault.images.length, 0)

  return (
    <section className="section faults" id="faults" aria-labelledby="faults-title">
      <div className="container">
        <SectionHead
          index="03"
          label="INCIDENTS / 故障排查"
          title={
            <>
              故障不是意外，
              <br />
              是链路没拆开。
            </>
          }
          aside="5 个真实故障，按「现象 → 排查 → 根因 → 修复 → 复盘」整理。不是背命令，而是训练下一次更快定位的顺序。"
          titleId="faults-title"
        />

        <div className="faults__stats" data-reveal>
          <div className="faults__stat">
            <span className="faults__stat-value">{String(faults.length).padStart(2, '0')}</span>
            <span className="faults__stat-label">个真实故障</span>
          </div>
          <div className="faults__stat">
            <span className="faults__stat-value">{String(imageCount).padStart(2, '0')}</span>
            <span className="faults__stat-label">张现场截图</span>
          </div>
          <div className="faults__stat">
            <span className="faults__stat-value">05</span>
            <span className="faults__stat-label">份复盘记录</span>
          </div>
          <div className="faults__stat">
            <span className="faults__stat-value">03</span>
            <span className="faults__stat-label">类系统层级</span>
          </div>
        </div>

        <div className="faults__list">
          {faults.map((fault, index) => (
            <article
              className="fault"
              key={fault.id}
              data-reveal
              style={{ '--reveal-delay': `${index * 60}ms` }}
            >
              <div className="fault__meta">
                <span className="fault__num">#{fault.id}</span>
                <span className="fault__date">{fault.date}</span>
                <div className="fault__tools">
                  {fault.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>

              <div className="fault__body">
                <p className="eyebrow fault__eyebrow">INCIDENT / {fault.id}</p>
                <h3>{fault.title}</h3>
                <p className="fault__env">{fault.environment}</p>

                <div className="fault__grid">
                  <div className="fault__part">
                    <h4>现象</h4>
                    <ul>
                      {fault.symptom.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="fault__part">
                    <h4>根因</h4>
                    <p>{fault.rootCause}</p>
                  </div>
                  <div className="fault__part">
                    <h4>修复</h4>
                    <p>{fault.fix}</p>
                  </div>
                </div>

                {fault.images.length ? (
                  <div className={`fault__images${fault.images.length === 5 ? ' fault__images--five' : ''}`}>
                    {fault.images.map((image) => (
                      <figure key={image.src}>
                        <a
                          href={image.src}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`查看原图：${image.caption}`}
                        >
                          <img src={image.src} alt={image.alt} />
                          <span className="fault__zoom">VIEW FULL SIZE</span>
                        </a>
                        <figcaption>{image.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                ) : null}

                <p className="fault__lesson">
                  <span>复盘</span>
                  {fault.lesson}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
