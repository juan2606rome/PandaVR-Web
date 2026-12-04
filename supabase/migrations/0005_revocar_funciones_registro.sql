-- Las funciones de trigger de 0004 son SECURITY DEFINER en public: nadie debe poder llamarlas por /rest/v1/rpc.
revoke execute on function public.registro_cuenta_creada() from public, anon, authenticated;
revoke execute on function public.registro_cuenta_eliminada() from public, anon, authenticated;
