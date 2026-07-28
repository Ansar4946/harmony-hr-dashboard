'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CreditCard, Download, Crown, TrendingUp } from 'lucide-react';

const billingHistory = [
  { date: 'Apr 24, 2024', amount: '$499.00', status: 'Paid' },
  { date: 'Mar 24, 2024', amount: '$499.00', status: 'Paid' },
  { date: 'Feb 24, 2024', amount: '$499.00', status: 'Paid' },
  { date: 'Jan 24, 2024', amount: '$499.00', status: 'Paid' },
];

export function BillingSubscription() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-primary" />
          Billing & Subscription
        </CardTitle>
        <CardDescription>
          Manage your subscription plan and billing details.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Subscription Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-6 rounded-2xl bg-muted/30 border border-border flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center">
              <Crown className="h-10 w-10 text-primary" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h4 className="text-lg font-semibold">Professional - 250 Employees</h4>
              <p className="text-sm text-muted-foreground">
                Monthly cycle • <strong>$499/month</strong>
              </p>
              <p className="text-sm text-muted-foreground mt-1 flex items-center justify-center sm:justify-start gap-1">
                <CreditCard className="h-4 w-4" />
                Visa ending in ****1234
              </p>
            </div>
            <div className="flex flex-col gap-2 w-full sm:w-auto">
              <Button className="bg-primary hover:bg-primary/90 w-full sm:w-auto">Upgrade Plan</Button>
              <Button variant="outline" className="w-full sm:w-auto">Manage Billing</Button>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-muted/20">
            <h4 className="text-sm text-muted-foreground mb-2">Next Payment</h4>
            <p className="text-2xl font-bold text-primary">$499.00</p>
            <p className="text-sm text-muted-foreground mt-1">Due on May 24, 2024</p>
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Seats Used</span>
                <span className="font-bold">212 / 250</span>
              </div>
              <div className="w-full bg-muted h-1.5 rounded-full mt-2">
                <div className="bg-primary h-full rounded-full" style={{ width: '85%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Billing History */}
        <div>
          <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Billing History
          </h4>
          <div className="border border-border rounded-xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Invoice</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {billingHistory.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{item.date}</TableCell>
                    <TableCell>{item.amount}</TableCell>
                    <TableCell>
                      <Badge variant="default" className="bg-green-100 text-green-700 hover:bg-green-100">
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="link" size="sm" className="text-primary flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        PDF
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}