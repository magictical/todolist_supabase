-- Enable Realtime for the todos table
-- This is required for the client to receive real-time updates
alter publication supabase_realtime add table todos;

-- Verify the setting (optional, just for confirmation)
select * from pg_publication_tables where pubname = 'supabase_realtime';
