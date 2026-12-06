import { Mail, Phone, MapPin, Code2 } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: 'vanzkt03@gmail.com',
    link: 'mailto:vanzkt03@gmail.com'
  },
  {
    icon: Phone,
    title: 'WhatsApp',
    value: '+62882006586443',
    link: 'https://wa.me/+62882006586443'
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Klaten, Indonesia',
    link: null
  }
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-heading">
          <span className="hero-label">GET IN TOUCH</span>
          <h2 className="section-title">
            Let's <span className="accent">Connect</span>
          </h2>
          <p className="section-subtitle">
            Tertarik untuk bekerja sama atau berdiskusi mengenai
            teknologi dan pengembangan sistem? Silakan hubungi saya.
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-message">
            <h3>Mari Berdiskusi!</h3>
            <p>
              Saya terbuka untuk peluang magang, kolaborasi proyek,
              maupun kesempatan pengembangan karier di bidang
              teknologi informasi.
            </p>

            <a
              href="https://github.com/vanzKTxyz"
              target="_blank"
              rel="noreferrer"
              className="contact-github"
            >
             <Code2 size={20} />
              Kunjungi GitHub
            </a>
          </div>

          <div className="contact-list">
            {contactInfo.map((item) => {
              const Icon = item.icon;

              return (
                <div className="contact-item" key={item.title}>
                  <div className="contact-icon">
                    <Icon size={22} />
                  </div>

                  <div className="contact-item-content">
                    <span>{item.title}</span>

                    {item.link ? (
                      <a
                        href={item.link}
                        target={item.title === 'WhatsApp' ? '_blank' : undefined}
                        rel={item.title === 'WhatsApp' ? 'noreferrer' : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p>{item.value}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
