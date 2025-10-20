import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true, versionKey: false })
export class User {
  @Prop({ type: String, required: true })
  name: string;
  @Prop({ type: String, required: true })
  email: string;
  @Prop({ type: String, required: true })
  password: string;
  @Prop({
    type: String,
    required: true,
    enum: ['male', 'female'],
    default: 'female',
  })
  gender: string;
  @Prop({
    type: String,
    required: true,
    enum: ['pending', 'verified', 'blocked'],
    default: 'pending',
  })
  status: string;
  @Prop({ type: Boolean, default: false })
  online: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);
