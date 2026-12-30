import { Activity, ArrowUpRight, Cpu, Gamepad2, MessageCircle, Thermometer, Wrench } from 'lucide-react';
import { QUOTE_URLS } from '../data/site';

const SERVICES = [
  {
    number: '01',
    title: 'Console cleaning & servicing',
    description: 'A full clean and service to keep your PS5 running cool, quiet and ready for long sessions.',
    icon: Wrench,
  },
  {
    number: '02',
    title: 'Overheating fixes',
    description: 'We check why your console is running hot and service it to sort the problem out.',
    icon: Thermometer,
  },
  {
    number: '03',
    title: 'Controller repairs',
    description: 'Faulty buttons, triggers or connection problems? We check the controller and repair it.',
    icon: Gamepad2,
  },
  {
    number: '04',
    title: 'Stick drift repair',
    description: 'We diagnose and repair analog stick drift on DualSense controllers.',
    icon: Activity,
  },
  {
    number: '05',
    title: 'TMR anti-drift stick install',
    description: 'Upgrade your controller with TMR anti-drift analog sticks for a lasting fix.',
    icon: Cpu,
  },
];

export function Repairs() {
  return (
    <section className="section repairs-section" id="repairs" aria-labelledby="repairs-title">
      <div className="container">
        <div className="repairs-layout">
          <div className="repairs-copy">
            <p className="eyebrow">
              <span className="section-no">03</span>
              Repair bay
            </p>
            <h2 id="repairs-title">
              It breaks.
              <br />
              <em>We bring it back.</em>
            </h2>
            <p className="repairs-lead">
              A hot console. A drifting stick. A controller that does not feel right. Tell us
              what is wrong and we will check it out.
            </p>

            <div className="repairs-promise">
              <span className="repairs-promise-mark" aria-hidden="true">
                ₹0
              </span>
              <div>
                <strong>No inspection fee.</strong>
                <p>Send the problem on WhatsApp. Get a quote before you bring it in.</p>
              </div>
            </div>

            <a
              className="btn btn-primary btn-lg repairs-cta"
              href={QUOTE_URLS.repair}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Get a repair quote
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </div>

          <ul className="repair-list">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <li className="repair-row" key={service.number}>
                  <span className="repair-no">{service.number}</span>
                  <span className="repair-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <div className="repair-text">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
