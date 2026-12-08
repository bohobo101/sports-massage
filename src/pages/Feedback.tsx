import FeedbackForm from '../../components/FeedbackForm';
import { useAuth } from '../auth';

export default function Feedback() {
  const { user, api } = useAuth();
  return (
    <>
      <h1>Send feedback</h1>
      <FeedbackForm uid={user?.uid} send={(d) => api.sendFeedback(d)} signInHref="/account" />
    </>
  );
}
