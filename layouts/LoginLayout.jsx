import Background from "@/components/Background";

const LoginLayout = ({ children }) => {
  return (
    <div className="relative h-dvh overflow-hidden">
      <Background />
      {children}
    </div>
  );
};

export default LoginLayout;
