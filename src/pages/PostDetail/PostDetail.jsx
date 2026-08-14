import { useParams, Link } from 'react-router-dom';
import { Typography, Button } from 'antd';
import { volleyballPlayers } from '../../data/volleyballPlayers';
import cls from './PostDetail.module.scss';

const { Title, Paragraph } = Typography;

const PostDetail = () => {
    const { id } = useParams();
    const player = volleyballPlayers[id];

    if (!player) {
        return (
            <div className={cls.errorContainer}>
                <Title level={1} className={cls.errorTitle}>Волейболист не найден</Title>
                <Paragraph className={cls.errorText}>Запрашиваемая страница игрока не существует.</Paragraph>
                <Link to="/posts">
                    <Button color='purple' variant='solid' size='large' type="primary">Назад к списку игроков</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className={cls.postDetail}>
            <div className={cls.contentWrapper}>
                <div className={cls.textColumn}>
                    <Title level={1}>{player.title}</Title>
                    <Paragraph style={{ fontStyle: 'italic', fontSize: '24px', color: '#aaa' }}>
                        {player.debutDate}
                    </Paragraph>
                    <Paragraph className={cls.body}>{player.body}</Paragraph>
                    <Title level={3} style={{ marginTop: '24px', color: '#fff' }}>Главные достижения:</Title>
                    <ul>
                        {player.achievements.map((item, index) => (
                            <li key={index} style={{ marginBottom: '8px', fontSize: '18px' }}>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <div className={cls.backButton}>
                        <Link to="/posts">
                            <Button type="primary" size="large">Назад к списку игроков</Button>
                        </Link>
                    </div>
                </div>
                {player.image && (
                    <div className={cls.imageColumn}>
                        <img
                            src={player.image}
                            alt={player.title}
                            className={cls.playerImage}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default PostDetail;