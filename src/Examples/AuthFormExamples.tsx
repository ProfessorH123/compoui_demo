import { User, Mail, Lock } from "lucide-react";
import { AuthForm } from "compoui";

const AuthFormExamples = () => {
  const handleSubmit = (data: Record<string, string>) => {
    console.log("Form submitted:", data);
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-6">
      <h1
      className="text-4xl font-bold text-gray-800 text-center mb-12">
        AuthForm Examples
      </h1>

      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {/* Basic Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:shadow-xl transition">
          <div className="flex items-center gap-2 mb-4">
            <Lock className="text-blue-500" />
            <h2 className="text-2xl font-bold text-gray-700">Basic Form</h2>
          </div>
          <AuthForm
            onSubmit={handleSubmit}
            title="Sign In"
            buttonText="Login"
          />
        </div>

        {/* Custom Fields Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:shadow-xl transition">
          <div className="flex items-center gap-2 mb-4">
            <Mail className="text-green-500" />
            <h2 className="text-2xl font-bold text-gray-700">
              Custom Fields
            </h2>
          </div>
          <AuthForm
            onSubmit={handleSubmit}
            title="Register"
            buttonText="Create Account"
            customFields={[
              {
                name: "username",
                type: "text",
                placeholder: "Username",
                icon: <User />,
                isRequired: true,
              },
              {
                name: "phone",
                type: "tel",
                placeholder: "Phone Number",
                isRequired: true,
              },
            ]}
          />
        </div>

        {/* French Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:shadow-xl transition">
          <div className="flex items-center gap-2 mb-4">
            <User className="text-purple-500" />
            <h2 className="text-2xl font-bold text-gray-700">
              Formulaire en Français
            </h2>
          </div>
          <AuthForm
            onSubmit={handleSubmit}
            title="Bienvenue"
            emailPlaceholder="Adresse e-mail"
            passwordPlaceholder="Mot de passe"
            buttonText="Se Connecter"
            customFields={[
              {
                name: "nom",
                type: "text",
                placeholder: "Nom complet",
                icon: <User />,
                isRequired: true,
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default AuthFormExamples;
