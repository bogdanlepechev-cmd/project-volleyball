import { Link } from 'react-router-dom';
import { Typography } from 'antd';
import { volleyballPlayers } from '../../data/volleyballPlayers';
import cls from './Posts.module.scss';

const { Title } = Typography;

const playersList = Object.entries(volleyballPlayers).map(([id, player]) => ({
    id,
    ...player,
}));

const Posts = () => {
    return (
        <div className={cls.postsPage}>
            <Title level={1}>Легенды волейбола</Title>
            <div className={cls.postsContainer}>
                {playersList.map((player) => (
                    <div key={player.id} className={cls.postItem}>
                        <Link to={`/posts/${player.id}`} className={cls.postLink}>
                            <Title level={4}>{player.title}</Title>
                        </Link>
                        <p style={{ fontWeight: '700', color: '#cac6c6', marginBottom: '12px' }}>
                            {player.debutDate}
                        </p>
                        <p className={cls.postBody}>{player.body}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Posts;