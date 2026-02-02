import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Restaurant from '@/models/Restaurant';

// Correct type definition for the params
type Props = {
    params: Promise<{
        id: string;
    }>;
};

export async function GET(
    request: Request,
    props: Props
) {
    const params = await props.params;
    await dbConnect();

    try {
        const restaurant = await Restaurant.findById(params.id);
        if (!restaurant) {
            return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
        }
        return NextResponse.json(restaurant);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch restaurant' }, { status: 500 });
    }
}
