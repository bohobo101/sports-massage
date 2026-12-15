import FeedbackForm from '../../components/FeedbackForm';
import { useAuth } from '../auth';
import { CONTACT_EMAIL } from '../config';

export default function Feedback() {
  const { user, api } = useAuth();
  return (
    <>
      <h1>Send feedback</h1>
      <FeedbackForm uid={user?.uid} send={(d) => api.sendFeedback(d)} signInHref="/account" contactEmail={CONTACT_EMAIL || undefined} />
    </>
  );
}
