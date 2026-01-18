import { Button } from "./components/ui/button";
import Layout from "@/app/layout";
export default function App() {
  return (
    <>
      <Layout>
        {" "}
        <div className="flex min-h-svh flex-col items-center justify-center">
          <Button>Click me</Button>
        </div>
      </Layout>
    </>
  );
}
