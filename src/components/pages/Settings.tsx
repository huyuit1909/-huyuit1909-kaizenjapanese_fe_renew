import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Separator } from '../ui/separator';

export const Settings: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();

  return (
    <div className="space-y-6 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Giao diện</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label>Chế độ tối</Label>
              <p className="text-gray-500 dark:text-gray-400">
                Bật/tắt chế độ giao diện tối
              </p>
            </div>
            <Switch
              checked={theme === 'dark'}
              onCheckedChange={toggleTheme}
            />
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Ngôn ngữ giao diện</Label>
            <Select
              value={language}
              onValueChange={(value: any) => setLanguage(value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="jp">日本語 (Japanese)</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="vn">Tiếng Việt (Vietnamese)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Học tập</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Số từ ôn tập mỗi ngày</Label>
            <Select defaultValue="20">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10 từ</SelectItem>
                <SelectItem value="20">20 từ</SelectItem>
                <SelectItem value="30">30 từ</SelectItem>
                <SelectItem value="50">50 từ</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label>Tự động phát âm</Label>
              <p className="text-gray-500 dark:text-gray-400">
                Tự động phát âm khi lật thẻ flashcard
              </p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label>Hiển thị romaji</Label>
              <p className="text-gray-500 dark:text-gray-400">
                Hiển thị cách đọc romaji cùng với hiragana
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Thông báo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label>Nhắc nhở học tập hàng ngày</Label>
              <p className="text-gray-500 dark:text-gray-400">
                Nhận thông báo nhắc nhở học từ vựng
              </p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Thời gian nhắc nhở</Label>
            <Select defaultValue="09:00">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="07:00">07:00</SelectItem>
                <SelectItem value="09:00">09:00</SelectItem>
                <SelectItem value="12:00">12:00</SelectItem>
                <SelectItem value="18:00">18:00</SelectItem>
                <SelectItem value="20:00">20:00</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tài khoản</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Email</Label>
            <p className="text-gray-600 dark:text-gray-400">
              user@kaizenjapanese.com
            </p>
          </div>
          <Separator />
          <div>
            <Label>Cấp độ</Label>
            <p className="text-gray-600 dark:text-gray-400">N3 - Intermediate</p>
          </div>
          <Separator />
          <div>
            <Label>Ngày tham gia</Label>
            <p className="text-gray-600 dark:text-gray-400">
              15 tháng 10, 2025
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
