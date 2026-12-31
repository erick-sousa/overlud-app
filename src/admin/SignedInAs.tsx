import sendToBot from "./sendToBot";
import Button from "./Button";

export default function SignedInAs({
  name,
  onSignedOut,
}: {
  name: string;
  onSignedOut: () => Promise<void>;
}) {
  async function signOut() {
    const error = await sendToBot("sign-out", {});
    if (error) alert(error);
    else await onSignedOut();
  }

  return (
    <div className="flex items-center gap-3">
      <p>Signed in as {name}</p>
      <Button onClick={signOut}>Sign out</Button>
    </div>
  );
}
