import type { UserProfileCardProps } from '../../types';

export function UserProfileCard(props: UserProfileCardProps) {
    const {user, showEmail, showRole, onEdit, children} = props
   
    return (
        <div>
            <img src={user.avatarUrl} />
            <p>{user.name}</p>
            {showEmail == true ? <p>{user.email}</p> : false}
            {showRole ? <p>{user.role}</p> : false}
            {onEdit && ( <button onClick={() => onEdit(user.id)}> Edit</button>)}
            {children}
        </div>
    )
}