import Button from '../Button';

export default function ButtonExample() {
  return (
    <div className="flex flex-wrap gap-4 p-8">
      <Button onClick={() => console.log('Primary button clicked')}>
        Get Free Quote
      </Button>
      <Button variant="secondary" onClick={() => console.log('Secondary button clicked')}>
        Learn More
      </Button>
      <Button variant="outline" onClick={() => console.log('Outline button clicked')}>
        Contact Us
      </Button>
      <Button size="sm" onClick={() => console.log('Small button clicked')}>
        Small
      </Button>
      <Button size="lg" onClick={() => console.log('Large button clicked')}>
        Large Button
      </Button>
    </div>
  );
}