import React from "react";
import { Brain, Cloud, Terminal, Scan } from "lucide-react";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const EngineSelector = ({ selectedEngine, hasImage, onEngineChange }) => {
  const engines = [
    {
      id: "openrouter",
      name: "OpenRouter API",
      description: "Cloud Vision AI",
      icon: Cloud,
    },
    {
      id: "ollama",
      name: "Ollama",
      description: "Local Vision Model",
      icon: Terminal,
    },
    {
      id: "yolo",
      name: "YOLO",
      description: hasImage
        ? "Real-time object detection"
        : "Upload an image to enable",
      icon: Scan,
      disabled: !hasImage,
    },
  ];

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          Choose AI Engine
        </CardTitle>
      </CardHeader>

      <CardContent>

        <RadioGroup
          value={selectedEngine}
          onValueChange={onEngineChange}
          className="grid grid-cols-3 gap-3"
        >
          {engines.map((engine) => {

            const Icon = engine.icon;

            return (
              <label
                key={engine.id}
                htmlFor={engine.id}
                className="cursor-pointer w-full"
              >

                <RadioGroupItem
                  value={engine.id}
                  id={engine.id}
                  className="hidden"
                  disabled={engine.disabled}
                />

                <div
                  className={`w-full flex items-center gap-3 rounded-xl border px-4 py-3 transition-all

                ${selectedEngine === engine.id
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background hover:border-primary"
                    }

                ${engine.disabled
                      ? "opacity-40 cursor-not-allowed"
                      : ""
                    }
                `}
                >

                  <Icon className="w-5 h-5" />

                  <div>

                    <div className="font-medium">

                      {engine.name}

                    </div>

                    <div className="text-[11px] opacity-75 leading-tight">

                      {engine.description}

                    </div>

                  </div>

                </div>

              </label>
            );

          })}
        </RadioGroup>

      </CardContent>
    </Card>
  );;
};

export default EngineSelector;