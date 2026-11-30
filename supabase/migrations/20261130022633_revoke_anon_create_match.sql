-- Harden JOGA's match-creation RPC: anonymous callers cannot execute it.
-- The app uses this RPC only from authenticated sessions.
REVOKE EXECUTE ON FUNCTION public.create_match(text,text,text,date,time without time zone,text,text,text,integer,numeric,text,text,boolean,boolean,text,text,integer,integer,text) FROM anon, PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_match(text,text,text,date,time without time zone,text,text,text,integer,numeric,text,text,boolean,boolean,text,text,integer,integer,text) TO authenticated;
