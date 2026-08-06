# 🚀 Guia de Deployment — FER ALUMÍNIOS

## Deployment no Vercel (Recomendado)

O site está **100% pronto** para deployment automático no Vercel. Basta seguir estes passos:

### Opção 1: Deploy com Git (Automático) ⭐ RECOMENDADO

**Passo 1:** Abra https://vercel.com

**Passo 2:** Faça login com GitHub ou crie uma conta

**Passo 3:** Clique em **"Add New..."** → **"Project"**

**Passo 4:** Selecione o repositório `CaioRods/feraluminios`

**Passo 5:** Na página de configuração do projeto:
- **Framework Preset:** Next.js (será detectado automaticamente)
- **Root Directory:** ./ (raiz do projeto)
- **Build Command:** `npm run build` (padrão)
- **Output Directory:** `.next` (padrão)
- **Install Command:** `npm install` (padrão)

**Passo 6:** Clique em **"Deploy"** e aguarde (~2-3 minutos)

✅ **Pronto!** Seu site estará online em `https://seu-projeto.vercel.app`

---

### Opção 2: Deploy via CLI (Linha de comando)

```bash
# Instale Vercel CLI
npm install -g vercel

# Na pasta do projeto
cd /Users/caiorodrigues/Documents/Fer-landing

# Execute o deploy
vercel --prod
```

---

## Configuração de Domínio Customizado

Após o deployment no Vercel:

1. Acesse o **Vercel Dashboard**
2. Selecione seu projeto
3. Vá em **Settings** → **Domains**
4. Clique em **"Add Domain"**
5. Digite seu domínio (ex: `feraluminios.com.br`)
6. Siga as instruções para apontar seu DNS

---

## Variáveis de Ambiente (Já Configuradas)

O arquivo `.env.local` já está pronto com:

```env
NEXT_PUBLIC_SITE_URL=https://feraluminios.vercel.app
# Mude para seu domínio customizado após configurar DNS
```

**Para mudar após deployment:**
1. Vá em **Settings** → **Environment Variables**
2. Edite `NEXT_PUBLIC_SITE_URL`
3. Redeploy automático acontece

---

## Monitoramento & Analytics

No Vercel Dashboard você terá acesso a:

✅ **Performance Metrics**
- Page load times
- Core Web Vitals
- Build durations

✅ **Analytics**
- Número de visitors
- Countries
- Top pages

✅ **Logs**
- Build logs
- Function logs
- Error tracking

---

## O Que Foi Otimizado para Vercel

✅ **Build Configuration** (`vercel.json`)
- Otimizações automáticas do Next.js
- Headers de segurança
- Redirects pré-configurados

✅ **Performance**
- Image Optimization (AVIF/WebP)
- Automatic Code Splitting
- ISR (Incremental Static Regeneration)

✅ **Security Headers**
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection
- Referrer-Policy
- Permissions-Policy

---

## Troubleshooting

### Build falha com erro de memória?
Vercel aloca automaticamente mais recursos se necessário. Se persistir:
1. Vá em **Settings** → **Build & Development Settings**
2. Aumentar **Node.js Version** para 20.x

### Site lento?
1. Verifique Analytics no Vercel Dashboard
2. Verifique **Lighthouse Score** em Production
3. Considere habilitar **Edge Caching**

### Erro 404 em páginas dinâmicas?
O site usa **React Server Components** (RSC). Vercel suporta nativamente.
Se houver erro, verifique se o Next.js version é 16.3.0+

---

## Rollback Automático

Vercel mantém histórico de deployments. Para voltar a uma versão anterior:

1. **Vercel Dashboard** → Seu projeto
2. **Deployments**
3. Clique no deployment que quer restaurar
4. Clique em **"Promote to Production"**

---

## Próximos Passos

1. ✅ Fazer deploy no Vercel
2. 🖼️ Substituir imagens placeholder por fotos reais
   - Editar: `lib/images.ts`
3. 📧 Configurar formulário de contato (backend)
4. 📱 Testar em devices reais
5. 🎯 Submeter para indexação no Google

---

**Qualquer dúvida?** Vercel tem excelente documentação em https://vercel.com/docs
