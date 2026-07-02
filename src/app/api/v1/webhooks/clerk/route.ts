import { Webhook } from 'svix';
import { headers } from 'next/headers';
import { WebhookEvent } from '@clerk/nextjs/server';
import { upsertUser, deleteUser } from '@/lib/db/users';

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    return Response.json(
      { error: 'Webhook secret not configured' },
      { status: 500 }
    );
  }

  const headerPayload = await headers();
  const svixId = headerPayload.get('svix-id');
  const svixTimestamp = headerPayload.get('svix-timestamp');
  const svixSignature = headerPayload.get('svix-signature');

  if (!svixId || !svixTimestamp || !svixSignature) {
    return Response.json({ error: 'Missing svix headers' }, { status: 400 });
  }

  const payload = await req.text();
  const wh = new Webhook(WEBHOOK_SECRET);

  let evt: WebhookEvent;
  try {
    evt = wh.verify(payload, {
      'svix-id': svixId,
      'svix-timestamp': svixTimestamp,
      'svix-signature': svixSignature,
    }) as WebhookEvent;
  } catch {
    return Response.json({ error: 'Invalid webhook signature' }, { status: 401 });
  }

  const { type, data } = evt;

  try {
    switch (type) {
      case 'user.created':
      case 'user.updated': {
        await upsertUser({
          clerk_id: data.id,
          email: data.email_addresses?.[0]?.email_address ?? '',
          name: `${data.first_name ?? ''} ${data.last_name ?? ''}`.trim() || 'User',
          avatar_url: data.image_url,
        });
        break;
      }

      case 'user.deleted': {
        if (data.id) {
          await deleteUser(data.id);
        }
        break;
      }
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('Webhook handler error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
