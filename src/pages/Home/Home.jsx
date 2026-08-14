import { Typography } from 'antd';
import styles from './Home.module.scss';

const { Title, Paragraph } = Typography;

const Home = () => {
    return (
        <div className={styles.home}>
            <Title level={2}>Добро пожаловать в волейбольный блог!</Title>
            <Paragraph className={styles.text}>
                Волейбол — это спорт молниеносных решений, командного доверия и невероятной высоты. Здесь каждый розыгрыш мяча превращается в захтыватывающую дуэль, где важна каждая доля секунды, идеальный пас и мощнейший удар над сеткой.
            </Paragraph>
            <Paragraph className={styles.text}>
                Этот ресурс посвящен великим мастерам площадки, которые переписали историю мирового спорта, их триумфам на международной арене, а также секретам тактики и техники, делающим волейбол одной из самых зрелищных игр в мире.
            </Paragraph>
        </div>
    );
};

export default Home;