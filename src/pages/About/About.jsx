import { Typography } from 'antd';
import styles from './About.module.scss';

const { Title, Paragraph } = Typography;

const About = () => {
  return (
    <div className={styles.about}>
      <Title level={2}>О волейбольном блоге</Title>
      <div className={styles.contentContainer}>
        <div className={styles.textColumn}>
          <Paragraph className={styles.text}>
            Этот проект был сделан как цифровая площадка, созданная из глубокой страсти к классическому и пляжному волейболу.
            Моя цель — объединить болельщиков, игроков и всех, кто увлечен этим динамичным, интеллектуальным и зрелищным видом спорта.
          </Paragraph>
          <Paragraph className={styles.text}>
            На страницах блога я регулярно публикую подробные материалы о выдающихся спортсменах современности и прошлых лет, разбираем ключевые моменты великих матчей,
            а также слежу за главными мировыми турнирами, такими как Лига наций, чемпионаты мира и Олимпийские игры. Здесь каждый любитель волейбола найдет что-то интересное для себя.
          </Paragraph>
        </div>
        <div className={styles.videoColumn}>
          <video
            src="/voleybal.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className={styles.video}
          />
        </div>
      </div>
    </div>
  );
};

export default About;