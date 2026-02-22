export default function Footer() {
  return (
    <footer className="bg-slate-900 text-center py-4 mt-8 border-t border-slate-700">
      <p className="text-slate-400 text-sm">
        &copy; {new Date().getFullYear()} EntregaPro. Todos os direitos reservados.
      </p>
    </footer>
  );
}
