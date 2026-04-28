import { NextResponse } from 'next/server';
import { UserService } from '@/lib/db-service';

export async function POST(request: Request) {
    try {
        const { mobile } = await request.json();

        if (!mobile) {
            return NextResponse.json(
                { success: false, error: 'Mobile number is required' },
                { status: 400 }
            );
        }

        // Check if user exists
        const user = await UserService.findUserByMobile(mobile);
        const isNewUser = !user;

        // Generate OTP (Fixed to 123456 for simulation/dev)
        const otp = '123456';

        // Store OTP in database
        await UserService.createOtp(mobile, otp);

        // Log OTP to console (Simulation)
        console.log(`[OTP Simulation] OTP for ${mobile}: ${otp}`);

        return NextResponse.json({
            success: true,
            message: 'OTP sent successfully',
            isNewUser
        });
    } catch (error) {
        console.error('Error sending OTP:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to send OTP' },
            { status: 500 }
        );
    }
}
