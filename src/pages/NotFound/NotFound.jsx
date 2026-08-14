import { Link } from 'react-router-dom';
import { Typography, Button } from 'antd';
import styles from './NotFound.module.scss';

const { Title, Paragraph } = Typography;

const NotFound = () => {
    return (
        <div className={styles.notFound}>
            <Title level={1} className={styles.errorCode}>404</Title>
            <Title level={3}>Страница не найдена</Title>
            <Paragraph className={styles.text}>
                Извините, запрашиваемая вами страница не существует.
            </Paragraph>
            <Link to="/">
                <Button color='purple' variant='solid' size='large' type="primary">На главную</Button>
            </Link>
        </div>
    );
};

export default NotFound