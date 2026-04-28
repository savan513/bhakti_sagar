import { NextResponse } from 'next/server';
import { UserService } from '@/lib/db-service';
import { SignJWT } from 'jose';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-prod';

export async function POST(request: Request) {
    try {
        const { mobile, otp, name } = await request.json();

        if (!mobile || !otp) {
            return NextResponse.json(
                { success: false, error: 'Mobile and OTP are required' },
                { status: 400 }
            );
        }

        // Verify OTP
        const isValid = await UserService.verifyOtp(mobile, otp);
        if (!isValid) {
            return NextResponse.json(
                { success: false, error: 'Invalid or expired OTP' },
                { status: 400 }
            );
        }

        // Find or Create User
        let user = await UserService.findUserByMobile(mobile);

        if (!user) {
            if (!name) {
                return NextResponse.json(
                    { success: false, error: 'Name is required for new registration', isNewUser: true },
                    { status: 400 }
                );
            }
            user = await UserService.createUser(name, mobile);
        }

        // Generate JWT
        const token = await new SignJWT({
            id: user.id,
            mobile: user.mobile,
            role: user.role
        })
            .setProtectedHeader({ alg: 'HS256' })
            .setExpirationTime('7d')
            .sign(new TextEncoder().encode(JWT_SECRET));

        // Set Cookie
        cookies().set('auth_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60, // 7 days
            path: '/',
        });

        return NextResponse.json({ success: true, user });
    } catch (error) {
        console.error('Error verifying OTP:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to verify OTP' },
            { status: 500 }
        );
    }
}
