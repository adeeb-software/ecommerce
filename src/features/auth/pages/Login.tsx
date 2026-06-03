import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Button } from "../../../shared/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../shared/components/ui/card";
import { Input } from "../../../shared/components/ui/input";
import { Label } from "../../../shared/components/ui/label";
import { useTranslation } from "react-i18next";

const Login = () => {
  const { t } = useTranslation();
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!auth) throw new Error("Login must be used inside AuthProvider");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await auth.login(email, password);
      navigate("/");
    } catch (err) {
      setError("Login failed. Check your credentials.");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{t("auth.loginTitle")}</CardTitle>

          <CardDescription>{t("auth.loginDescription")}</CardDescription>

          <CardAction>
            <Button variant="link" onClick={() => navigate("/signup")}>
              {t("auth.signup")}
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">{t("auth.email")}</Label>

                <Input
                  id="email"
                  type="email"
                  value={email}
                  placeholder="m@example.com"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">{t("auth.password")}</Label>

                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    {t("auth.forgotPassword")}
                  </a>
                </div>

                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {error && <p style={{ color: "red" }}>{error}</p>}
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full" onClick={handleSubmit}>
            {t("auth.login")}
          </Button>

          <Button variant="outline" className="w-full">
            {t("auth.loginWithGoogle")}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Login;
/*    <div style={{ maxWidth: 400, margin: "50px auto" }}>

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <div>

          <label>Email:</label>

          <input

            type="email"

            value={email}

            onChange={(e) => setEmail(e.target.value)}

            required

          />

        </div>



        <div style={{ marginTop: 10 }}>

          <label>Password:</label>

          <input

            type="password"

            value={password}

            onChange={(e) => setPassword(e.target.value)}

            required

          />

        </div>



        {error && <p style={{ color: "red" }}>{error}</p>}



        <button type="submit" style={{ marginTop: 20 }}>

          Login

        </button>

      </form>

    </div>
*/
