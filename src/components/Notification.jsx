function Notification ( { hasNewMessage } )
{
    return (
      <div>
        <h2>Inbox</h2>
        {hasNewMessage && <p>You have messages </p>}
      </div>
    );
    
}
export default Notification;