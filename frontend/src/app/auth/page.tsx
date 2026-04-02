import { Button } from "@/components/ui/button";

const auth = () => {
  return (
    <div className="flex  flex-col items-center justify-center">
      <h1>i am in auth</h1>
      <Button variant={"secondary"} className="text-2xl" size={"lg"}>
        Submit
      </Button>
    </div>
  );
};

export default auth;
