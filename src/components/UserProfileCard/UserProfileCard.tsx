import type { UserProfileCardProps } from '../../types';

export function UserProfileCard(props: UserProfileCardProps) {
    const user = props.user
    const showEmail = props.showEmail
    const showRole = props.showRole
    return (
        <div>
            <img src={user.avatarUrl} />
            <p>{user.name}</p>
            {showEmail == true ? <p>{user.email}</p> : false}
            {showRole ? <p>{user.role}</p> : false}
        </div>
    )
}