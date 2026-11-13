import React, { useState } from 'react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { ShieldCheck, Lock, Mail, ArrowRight, UserCheck, Key, ArrowLeft, Sparkles } from 'lucide-react';
import { store } from '../../services/store';

interface LoginPageProps {
  onLoginSuccess: () => void;
  onNavigate: (path: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigate }) => {
  const [email, setEmail] = useState('admin@louzadauniformes.com.br');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = store.login(email, password);
    if (success) {
      onLoginSuccess();
    } else {
      setError('Credenciais incorretas. Utilize os botões de acesso rápido abaixo.');
    }
  };

  const handleQuickAdmin = () => {
    store.loginAsAdmin();
    onLoginSuccess();
  };

  const handleQuickSeller = () => {
    store.loginAsSeller();
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B192C] via-[#1E3E62] to-[#0B192C] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Back to site button */}
      <div className="absolute top-6 left-6 z-20">
        <button
          onClick={() => onNavigate('/')}
          className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-xl backdrop-blur-md border border-white/10 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar ao Site Público</span>
        </button>
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-slate-50 p-6 sm:p-8 text-center border-b border-slate-100">
          <div className="flex justify-center mb-3">
            <BrandLogo size="md" showTagline={true} />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/80 text-slate-700 text-[11px] font-bold uppercase tracking-wider mt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
            Painel Administrativo & CRM
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
              {error}
            </div>
          )}

          {/* 1-CLICK QUICK ACCESS DEMO (As requested by user) */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-amber-900 text-xs font-extrabold uppercase tracking-wide">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Acesso Rápido de Demonstração</span>
            </div>
            <p className="text-[11px] text-amber-800 leading-snug">
              Selecione o perfil desejado para acessar o dashboard instantaneamente com 1 clique:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={handleQuickAdmin}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0B192C] hover:bg-slate-800 text-amber-400 font-bold text-xs shadow-xs transition"
              >
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>👑 Administrador</span>
              </button>

              <button
                type="button"
                onClick={handleQuickSeller}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-xs transition"
              >
                <UserCheck className="w-4 h-4 text-slate-950" />
                <span>💼 Consultor Vendas</span>
              </button>
            </div>
          </div>

          {/* Standard Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                E-mail Corporativo
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs pl-9 pr-3 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Senha
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs pl-9 pr-3 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-xs uppercase tracking-wider shadow-md transition"
            >
              <span>Acessar Painel</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Demo Credentials Reference */}
          <div className="text-[11px] text-slate-400 text-center border-t border-slate-100 pt-3">
            <div>Credenciais Padrão: <code>admin@louzadauniformes.com.br</code> / <code>admin123</code></div>
          </div>
        </div>
      </div>
    </div>
  );
};
