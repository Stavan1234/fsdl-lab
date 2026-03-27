import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Outbreak from '@/models/Outbreak';
import mongoose from 'mongoose';

export async function GET() {
  try {
    await dbConnect();
    const outbreaks = await Outbreak.find({}).sort({ lastUpdated: -1 });
    return NextResponse.json(outbreaks);
  } catch (error) {
    console.error('Error fetching outbreaks:', error);
    return NextResponse.json({ error: 'Failed to load outbreaks' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const body = await request.json();
    const outbreak = await Outbreak.create(body);
    return NextResponse.json(outbreak, { status: 201 });
  } catch (error) {
    console.error('Error creating outbreak:', error);
    return NextResponse.json({ error: 'Failed to create outbreak' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid or missing id' }, { status: 400 });
    }
    const body = await request.json();
    const updated = await Outbreak.findByIdAndUpdate(id, body, { new: true, runValidators: true });
    if (!updated) {
      return NextResponse.json({ error: 'Outbreak not found' }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error updating outbreak:', error);
    return NextResponse.json({ error: 'Failed to update outbreak' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid or missing id' }, { status: 400 });
    }
    const deleted = await Outbreak.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Outbreak not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Outbreak deleted successfully' });
  } catch (error) {
    console.error('Error deleting outbreak:', error);
    return NextResponse.json({ error: 'Failed to delete outbreak' }, { status: 500 });
  }
}