import { Link } from 'react-router';

const MailboxList = ({ mailboxes }) => {
  if (!mailboxes.length) {
    return <p>No mailboxes yet.</p>;
  }

  return (
    <>
    <h2>Mailbox List</h2>
    <ul>
      {mailboxes.map((mailbox) => (
        <li key={mailbox._id}>
          <Link
            to={`/mailboxes/${mailbox._id}`}
            className="mail-box" 
          >
            Mailbox {mailbox._id}
          </Link>
        </li>
      ))}
    </ul>
    </>
  );
};

export default MailboxList;
