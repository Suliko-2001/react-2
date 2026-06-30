import Header from "./components/Header";
import Card from "./components/Card";
function App() {
  return (
    <>
      <main className="bg-[#F7F7FE] h-screen">
        <Header></Header>
        <Card price="19.99"></Card>
        <Card price="24.99"></Card>
        <Card price="39.99"></Card>
      </main>
    </>
  );
}

export default App;
